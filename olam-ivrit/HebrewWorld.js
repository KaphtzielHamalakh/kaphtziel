import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { HEBREW_LETTERS, NIQQUD_VOWELS, HEBREW_VOCABULARY, GRAMMAR_LESSONS } from './hebrewData.js';
import { playPickupSound, playStepSound } from './soundEffects.js';
export class Hebrew3DWorld {
    container;
    scene;
    camera;
    renderer;
    isSoftwareGl = false;
    frameId = 0;
    isDisposed = false;
    lastTime = performance.now();
    totalElapsed = 0;
    avatarGroup = new THREE.Group();
    avatarBody = new THREE.Group();
    chestGroup = new THREE.Group();
    headGroup = new THREE.Group();
    leftLeg = new THREE.Group();
    rightLeg = new THREE.Group();
    leftShin = new THREE.Group();
    rightShin = new THREE.Group();
    leftArm = new THREE.Group();
    rightArm = new THREE.Group();
    leftForearm = new THREE.Group();
    rightForearm = new THREE.Group();
    playerVelocity = new THREE.Vector3();
    playerSpeed = 9.5;
    isSprinting = false;
    isMoving = false;
    walkCycle = 0;
    idleTime = 0;
    stepSoundTimer = 0;
    targetDestination = null;
    destinationRing = null;
    groundMesh = null;
    isCanvasPointerDown = false;
    pointerDownScreenPos = {
        x: 0,
        y: 0
    };
    canvasRaycaster = new THREE.Raycaster();
    pointerCoord = new THREE.Vector2();
    touchDragInput = {
        x: 0,
        y: 0
    };
    cameraTarget = new THREE.Vector3();
    cameraOffset = new THREE.Vector3(0, 4.6, 8.8);
    keys = {};
    joystickInput = {
        x: 0,
        y: 0
    };
    interactables = [];
    activeTarget = null;
    onTargetChange;
    onCollectShekel;
    shekelMeshes = [];
    constructor(container){
        this.container = container;
        this.isSoftwareGl = (()=>{
            try {
                const gl = document.createElement('canvas').getContext('webgl2');
                if (!gl) return true;
                const ext = gl.getExtension('WEBGL_debug_renderer_info');
                const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
                const gpu = String(gl.getParameter(param));
                gl.getExtension('WEBGL_lose_context')?.loseContext();
                return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
            } catch  {
                return true;
            }
        })();
        this.renderer = new THREE.WebGLRenderer({
            antialias: !this.isSoftwareGl,
            powerPreference: 'high-performance',
            alpha: false
        });
        this.renderer.setSize(container.clientWidth || 800, container.clientHeight || 600);
        this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;
        this.renderer.shadowMap.enabled = !this.isSoftwareGl;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(this.renderer.domElement);
        this.scene = new THREE.Scene();
        const skyColor = 0xe4d6be;
        this.scene.background = new THREE.Color(skyColor);
        this.scene.fog = new THREE.FogExp2(skyColor, 0.018);
        this.camera = new THREE.PerspectiveCamera(52, (container.clientWidth || 800) / (container.clientHeight || 600), 0.1, 200);
        this.camera.position.set(0, 5, 10);
        try {
            const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
            this.scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
            pmremGenerator.dispose();
        } catch (e) {
            console.warn('Could not build room environment:', e);
        }
        this.setupLighting();
        this.buildTerrain();
        this.buildAvatar();
        this.buildZone1AlefBet();
        this.buildZone2NiqqudOasis();
        this.buildZone3Shuk();
        this.buildZone4GrammarCitadel();
        this.spawnShekelCoins();
        this.setupEventListeners();
        this.startLoop();
    }
    setupLighting() {
        const dirLight = new THREE.DirectionalLight(0xfff3db, 2.2);
        dirLight.position.set(25, 40, 20);
        dirLight.castShadow = !this.isSoftwareGl;
        dirLight.shadow.mapSize.width = 1024;
        dirLight.shadow.mapSize.height = 1024;
        dirLight.shadow.camera.near = 0.5;
        dirLight.shadow.camera.far = 120;
        const d = 35;
        dirLight.shadow.camera.left = -d;
        dirLight.shadow.camera.right = d;
        dirLight.shadow.camera.top = d;
        dirLight.shadow.camera.bottom = -d;
        dirLight.shadow.bias = -0.0005;
        dirLight.shadow.normalBias = 0.02;
        this.scene.add(dirLight);
        const hemiLight = new THREE.HemisphereLight(0xb1e1ff, 0xbf9c6e, 1.1);
        this.scene.add(hemiLight);
        const ambient = new THREE.AmbientLight(0xffeedd, 0.4);
        this.scene.add(ambient);
    }
    createProceduralCanvasTexture(text, subtext, bgColor = '#d4c09d') {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 512, 512);
        ctx.strokeStyle = '#8a6d4b';
        ctx.lineWidth = 16;
        ctx.strokeRect(16, 16, 480, 480);
        ctx.strokeStyle = '#caa87b';
        ctx.lineWidth = 6;
        ctx.strokeRect(32, 32, 448, 448);
        ctx.fillStyle = '#2d1b0d';
        ctx.font = 'bold 220px "Assistant", "Heebo", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 256, subtext ? 220 : 256);
        if (subtext) {
            ctx.fillStyle = '#614022';
            ctx.font = 'bold 44px sans-serif';
            ctx.fillText(subtext, 256, 390);
        }
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
        return texture;
    }
    buildTerrain() {
        const groundGeo = new THREE.PlaneGeometry(160, 160, 16, 16);
        const groundMat = new THREE.MeshStandardMaterial({
            color: 0xdecbb2,
            roughness: 0.85,
            metalness: 0.05
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = !this.isSoftwareGl;
        this.groundMesh = ground;
        this.scene.add(ground);
        const ringGeo = new THREE.RingGeometry(0.5, 0.75, 24);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xe59b2b,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0,
            depthWrite: false
        });
        this.destinationRing = new THREE.Mesh(ringGeo, ringMat);
        this.destinationRing.rotation.x = -Math.PI / 2;
        this.destinationRing.position.y = 0.03;
        this.scene.add(this.destinationRing);
        const pathMat = new THREE.MeshStandardMaterial({
            color: 0xc8b499,
            roughness: 0.9
        });
        const pathNorthSouth = new THREE.Mesh(new THREE.PlaneGeometry(8, 90), pathMat);
        pathNorthSouth.rotation.x = -Math.PI / 2;
        pathNorthSouth.position.set(0, 0.025, 0);
        pathNorthSouth.receiveShadow = !this.isSoftwareGl;
        this.scene.add(pathNorthSouth);
        const pathEastWest = new THREE.Mesh(new THREE.PlaneGeometry(90, 8), pathMat);
        pathEastWest.rotation.x = -Math.PI / 2;
        pathEastWest.position.set(0, 0.026, 0);
        pathEastWest.receiveShadow = !this.isSoftwareGl;
        this.scene.add(pathEastWest);
        const centerPlaza = new THREE.Mesh(new THREE.CylinderGeometry(8, 8.5, 0.2, 32), new THREE.MeshStandardMaterial({
            color: 0xbaa487,
            roughness: 0.8
        }));
        centerPlaza.position.set(0, 0.1, 0);
        centerPlaza.receiveShadow = !this.isSoftwareGl;
        this.scene.add(centerPlaza);
        const duneMat = new THREE.MeshStandardMaterial({
            color: 0xd9b88f,
            roughness: 0.95
        });
        for(let angle = 0; angle < Math.PI * 2; angle += Math.PI / 7){
            const radius = 60 + Math.sin(angle * 3) * 8;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const dune = new THREE.Mesh(new THREE.ConeGeometry(18 + Math.sin(angle) * 4, 12, 10), duneMat);
            dune.position.set(x, 4, z);
            this.scene.add(dune);
        }
    }
    buildAvatar() {
        this.avatarGroup = new THREE.Group();
        this.avatarGroup.position.set(0, 0, 5);
        const shadowGeo = new THREE.CircleGeometry(0.85, 24);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x22150a,
            transparent: true,
            opacity: 0.38,
            depthWrite: false
        });
        const shadow = new THREE.Mesh(shadowGeo, shadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = 0.015;
        this.avatarGroup.add(shadow);
        const skinMat = new THREE.MeshStandardMaterial({
            color: 0xd49a72,
            roughness: 0.58,
            metalness: 0.04
        });
        const tunicMat = new THREE.MeshStandardMaterial({
            color: 0x28476b,
            roughness: 0.82,
            metalness: 0.05
        });
        const shirtMat = new THREE.MeshStandardMaterial({
            color: 0xede4d1,
            roughness: 0.88
        });
        const trouserMat = new THREE.MeshStandardMaterial({
            color: 0x363028,
            roughness: 0.85
        });
        const leatherMat = new THREE.MeshStandardMaterial({
            color: 0x5a3518,
            roughness: 0.48,
            metalness: 0.12
        });
        const brassMat = new THREE.MeshStandardMaterial({
            color: 0xd4af37,
            roughness: 0.28,
            metalness: 0.85
        });
        const bootSoleMat = new THREE.MeshStandardMaterial({
            color: 0x18120d,
            roughness: 0.9
        });
        const hairMat = new THREE.MeshStandardMaterial({
            color: 0x21160f,
            roughness: 0.9
        });
        const kipaMat = new THREE.MeshStandardMaterial({
            color: 0x17293d,
            roughness: 0.72
        });
        const scrollWoodMat = new THREE.MeshStandardMaterial({
            color: 0x704322,
            roughness: 0.55
        });
        const eyeWhiteMat = new THREE.MeshBasicMaterial({
            color: 0xf5f5f5
        });
        const eyeIrisMat = new THREE.MeshBasicMaterial({
            color: 0x3b2413
        });
        const eyePupilMat = new THREE.MeshBasicMaterial({
            color: 0x050505
        });
        this.avatarBody = new THREE.Group();
        const chest = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.65, 0.42), tunicMat);
        chest.position.y = 1.35;
        chest.castShadow = !this.isSoftwareGl;
        const vNeck = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.32), shirtMat);
        vNeck.position.set(0, 1.45, 0.215);
        const leftCollar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.05), tunicMat);
        leftCollar.position.set(-0.16, 1.5, 0.22);
        leftCollar.rotation.z = -0.3;
        const rightCollar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.05), tunicMat);
        rightCollar.position.set(0.16, 1.5, 0.22);
        rightCollar.rotation.z = 0.3;
        for(let b = 0; b < 3; b++){
            const button = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 8), brassMat);
            button.rotation.x = Math.PI / 2;
            button.position.set(0, 1.38 - b * 0.12, 0.22);
            this.avatarBody.add(button);
        }
        const waist = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.35, 0.38), tunicMat);
        waist.position.y = 0.95;
        const belt = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.12, 0.42), leatherMat);
        belt.position.y = 0.85;
        const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.05), brassMat);
        buckle.position.set(0, 0.85, 0.22);
        const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.14), leatherMat);
        pouch.position.set(0.35, 0.8, 0.05);
        const pouchStud = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), brassMat);
        pouchStud.position.set(0.35, 0.8, 0.13);
        const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.45, 16), tunicMat);
        skirt.position.y = 0.62;
        this.avatarBody.add(chest, vNeck, leftCollar, rightCollar, waist, belt, buckle, pouch, pouchStud, skirt);
        this.headGroup = new THREE.Group();
        this.headGroup.position.set(0, 1.78, 0);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.25, 12), skinMat);
        neck.position.y = -0.06;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), skinMat);
        head.scale.set(1.0, 1.15, 1.05);
        head.position.y = 0.22;
        head.castShadow = !this.isSoftwareGl;
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 6), skinMat);
        nose.rotation.x = Math.PI / 2;
        nose.position.set(0, 0.22, 0.32);
        const createEye = (isLeft)=>{
            const eyeGroup = new THREE.Group();
            const x = isLeft ? -0.11 : 0.11;
            eyeGroup.position.set(x, 0.25, 0.28);
            const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), eyeWhiteMat);
            sclera.scale.set(1.2, 0.8, 0.4);
            const iris = new THREE.Mesh(new THREE.CircleGeometry(0.025, 10), eyeIrisMat);
            iris.position.set(0, 0, 0.046);
            const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.012, 8), eyePupilMat);
            pupil.position.set(0, 0, 0.048);
            const brow = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.022, 0.03), hairMat);
            brow.position.set(0, 0.06, 0.03);
            brow.rotation.z = isLeft ? 0.1 : -0.1;
            eyeGroup.add(sclera, iris, pupil, brow);
            return eyeGroup;
        };
        const leftEye = createEye(true);
        const rightEye = createEye(false);
        const earGeo = new THREE.BoxGeometry(0.05, 0.12, 0.08);
        const leftEar = new THREE.Mesh(earGeo, skinMat);
        leftEar.position.set(-0.31, 0.22, -0.02);
        const rightEar = new THREE.Mesh(earGeo, skinMat);
        rightEar.position.set(0.31, 0.22, -0.02);
        const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.33, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.52), hairMat);
        hairCrown.position.set(0, 0.24, -0.02);
        const leftHairTuft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.2, 8), hairMat);
        leftHairTuft.position.set(-0.29, 0.18, 0.06);
        const rightHairTuft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.2, 8), hairMat);
        rightHairTuft.position.set(0.29, 0.18, 0.06);
        const kipa = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 16), kipaMat);
        kipa.position.set(0, 0.54, -0.06);
        kipa.rotation.x = -0.22;
        const kipaGoldRim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.02, 8, 24), brassMat);
        kipaGoldRim.position.copy(kipa.position);
        kipaGoldRim.rotation.x = kipa.rotation.x + Math.PI / 2;
        this.headGroup.add(neck, head, nose, leftEye, rightEye, leftEar, rightEar, hairCrown, leftHairTuft, rightHairTuft, kipa, kipaGoldRim);
        this.avatarBody.add(this.headGroup);
        const packGroup = new THREE.Group();
        packGroup.position.set(0, 1.3, -0.26);
        const packMain = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.58, 0.26), leatherMat);
        packMain.castShadow = !this.isSoftwareGl;
        const packFlap = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.2, 0.28), leatherMat);
        packFlap.position.set(0, 0.22, 0.01);
        const packBuckle1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.04), brassMat);
        packBuckle1.position.set(-0.16, 0.1, 0.14);
        const packBuckle2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.04), brassMat);
        packBuckle2.position.set(0.16, 0.1, 0.14);
        const scrollTube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.65, 12), scrollWoodMat);
        scrollTube.rotation.z = Math.PI / 2;
        scrollTube.position.set(0, 0.38, 0);
        const scrollCap1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12), brassMat);
        scrollCap1.rotation.z = Math.PI / 2;
        scrollCap1.position.set(-0.34, 0.38, 0);
        const scrollCap2 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12), brassMat);
        scrollCap2.rotation.z = Math.PI / 2;
        scrollCap2.position.set(0.34, 0.38, 0);
        const canteen = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 10), brassMat);
        canteen.position.set(-0.32, -0.05, 0);
        packGroup.add(packMain, packFlap, packBuckle1, packBuckle2, scrollTube, scrollCap1, scrollCap2, canteen);
        this.avatarBody.add(packGroup);
        const buildLeg = (isLeft)=>{
            const hipGroup = new THREE.Group();
            const x = isLeft ? -0.22 : 0.22;
            hipGroup.position.set(x, 0.58, 0);
            const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.52, 12), trouserMat);
            thigh.position.y = -0.24;
            thigh.castShadow = !this.isSoftwareGl;
            hipGroup.add(thigh);
            const shinGroup = new THREE.Group();
            shinGroup.position.set(0, -0.5, 0);
            const knee = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), trouserMat);
            knee.position.set(0, 0, 0.03);
            const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.10, 0.44, 12), trouserMat);
            shin.position.y = -0.2;
            shin.castShadow = !this.isSoftwareGl;
            const boot = new THREE.Group();
            boot.position.set(0, -0.42, 0.04);
            const sole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.42), bootSoleMat);
            sole.position.y = 0.04;
            const heel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.14), bootSoleMat);
            heel.position.set(0, 0.09, -0.12);
            const bootUpper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.36), leatherMat);
            bootUpper.position.set(0, 0.16, 0);
            const bootToe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 10), leatherMat);
            bootToe.rotation.x = Math.PI / 2;
            bootToe.position.set(0, 0.12, 0.14);
            boot.add(sole, heel, bootUpper, bootToe);
            shinGroup.add(knee, shin, boot);
            hipGroup.add(shinGroup);
            return {
                hipGroup,
                shinGroup
            };
        };
        const leftLegData = buildLeg(true);
        this.leftLeg = leftLegData.hipGroup;
        this.leftShin = leftLegData.shinGroup;
        const rightLegData = buildLeg(false);
        this.rightLeg = rightLegData.hipGroup;
        this.rightShin = rightLegData.shinGroup;
        const buildArm = (isLeft)=>{
            const shoulderGroup = new THREE.Group();
            const x = isLeft ? -0.48 : 0.48;
            shoulderGroup.position.set(x, 1.56, 0);
            const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), tunicMat);
            shoulderCap.position.set(isLeft ? -0.02 : 0.02, 0, 0);
            const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.10, 0.42, 12), tunicMat);
            upperArm.position.y = -0.22;
            shoulderGroup.add(shoulderCap, upperArm);
            const forearmGroup = new THREE.Group();
            forearmGroup.position.set(0, -0.42, 0);
            const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.08, 0.38, 12), shirtMat);
            forearm.position.y = -0.18;
            const handGroup = new THREE.Group();
            handGroup.position.set(0, -0.38, 0);
            const palm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.08), skinMat);
            const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.04), skinMat);
            thumb.position.set(isLeft ? 0.08 : -0.08, 0.02, 0.03);
            thumb.rotation.z = isLeft ? -0.3 : 0.3;
            const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.06), skinMat);
            fingers.position.set(0, -0.09, 0);
            handGroup.add(palm, thumb, fingers);
            forearmGroup.add(forearm, handGroup);
            shoulderGroup.add(forearmGroup);
            return {
                shoulderGroup,
                forearmGroup
            };
        };
        const leftArmData = buildArm(true);
        this.leftArm = leftArmData.shoulderGroup;
        this.leftForearm = leftArmData.forearmGroup;
        const rightArmData = buildArm(false);
        this.rightArm = rightArmData.shoulderGroup;
        this.rightForearm = rightArmData.forearmGroup;
        this.avatarGroup.add(this.avatarBody, this.leftLeg, this.rightLeg, this.leftArm, this.rightArm);
        this.scene.add(this.avatarGroup);
    }
    buildZone1AlefBet() {
        const zoneGroup = new THREE.Group();
        zoneGroup.position.set(0, 0, -28);
        const stoneMat = new THREE.MeshStandardMaterial({
            color: 0xdeb887,
            roughness: 0.8
        });
        const colGeo = new THREE.CylinderGeometry(0.7, 0.8, 6, 16);
        const leftCol = new THREE.Mesh(colGeo, stoneMat);
        leftCol.position.set(-8, 3, 0);
        const rightCol = new THREE.Mesh(colGeo, stoneMat);
        rightCol.position.set(8, 3, 0);
        const arch = new THREE.Mesh(new THREE.BoxGeometry(18, 1.2, 2), stoneMat);
        arch.position.set(0, 6.2, 0);
        const bannerTex = this.createProceduralCanvasTexture('אָלֶף־בֵּית', 'The Alef-Bet Grove', '#3a2012');
        const banner = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.8), new THREE.MeshBasicMaterial({
            map: bannerTex
        }));
        banner.position.set(0, 6.2, 1.05);
        zoneGroup.add(leftCol, rightCol, arch, banner);
        const featuredLetters = [
            {
                letter: HEBREW_LETTERS[0],
                pos: new THREE.Vector3(-6, 0, -5)
            },
            {
                letter: HEBREW_LETTERS[1],
                pos: new THREE.Vector3(-2, 0, -8)
            },
            {
                letter: HEBREW_LETTERS[2],
                pos: new THREE.Vector3(2, 0, -8)
            },
            {
                letter: HEBREW_LETTERS[20],
                pos: new THREE.Vector3(6, 0, -5)
            }
        ];
        featuredLetters.forEach(({ letter, pos })=>{
            const monGroup = new THREE.Group();
            monGroup.position.copy(pos);
            const base1 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.4, 2.4), stoneMat);
            base1.position.y = 0.2;
            const base2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 1.8), stoneMat);
            base2.position.y = 0.55;
            const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 1.8, 16), stoneMat);
            pillar.position.y = 1.6;
            const tex = this.createProceduralCanvasTexture(letter.char, letter.name, '#e8d4b3');
            const tabletMat = new THREE.MeshStandardMaterial({
                map: tex,
                roughness: 0.4,
                metalness: 0.1
            });
            const tablet = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.8, 0.22), tabletMat);
            tablet.position.y = 3.1;
            const ringGeo = new THREE.TorusGeometry(1.2, 0.05, 12, 32);
            const ringMat = new THREE.MeshBasicMaterial({
                color: 0x4aa3df
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.y = 3.1;
            ring.rotation.x = Math.PI / 2;
            monGroup.add(base1, base2, pillar, tablet, ring);
            zoneGroup.add(monGroup);
            const worldPos = pos.clone().add(zoneGroup.position);
            this.interactables.push({
                id: `mon-${letter.id}`,
                type: 'letter',
                title: `Letter: ${letter.name} (${letter.char})`,
                subtitle: `Sound: ${letter.soundDescription}`,
                position: worldPos,
                meshGroup: monGroup,
                dataRef: letter
            });
        });
        this.scene.add(zoneGroup);
    }
    buildZone2NiqqudOasis() {
        const zoneGroup = new THREE.Group();
        zoneGroup.position.set(28, 0, 0);
        const waterGeo = new THREE.CylinderGeometry(8, 8.4, 0.4, 32);
        const waterMat = new THREE.MeshStandardMaterial({
            color: 0x1f7ca8,
            roughness: 0.15,
            metalness: 0.6,
            transparent: true,
            opacity: 0.88
        });
        const pool = new THREE.Mesh(waterGeo, waterMat);
        pool.position.y = 0.2;
        zoneGroup.add(pool);
        const rimMat = new THREE.MeshStandardMaterial({
            color: 0xb5a082,
            roughness: 0.8
        });
        const rim = new THREE.Mesh(new THREE.TorusGeometry(8.2, 0.45, 12, 36), rimMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.35;
        zoneGroup.add(rim);
        this.addPalmTree(zoneGroup, -7, -6);
        this.addPalmTree(zoneGroup, 7, -6);
        this.addPalmTree(zoneGroup, -6, 7);
        const featuredVowels = [
            {
                vowel: NIQQUD_VOWELS[0],
                pos: new THREE.Vector3(-4, 0, -4)
            },
            {
                vowel: NIQQUD_VOWELS[1],
                pos: new THREE.Vector3(4, 0, -4)
            },
            {
                vowel: NIQQUD_VOWELS[2],
                pos: new THREE.Vector3(-4, 0, 4)
            },
            {
                vowel: NIQQUD_VOWELS[5],
                pos: new THREE.Vector3(4, 0, 4)
            }
        ];
        featuredVowels.forEach(({ vowel, pos })=>{
            const vGroup = new THREE.Group();
            vGroup.position.copy(pos);
            const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 1.4, 16), rimMat);
            ped.position.y = 0.7;
            const orbMat = new THREE.MeshStandardMaterial({
                color: 0x4de0d6,
                roughness: 0.2,
                metalness: 0.3
            });
            const orb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), orbMat);
            orb.position.y = 2.0;
            const tex = this.createProceduralCanvasTexture(vowel.sampleLetter, vowel.name, '#b5ebf7');
            const billboard = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({
                map: tex,
                transparent: true
            }));
            billboard.position.y = 2.0;
            billboard.position.z = 0.6;
            vGroup.add(ped, orb, billboard);
            zoneGroup.add(vGroup);
            const worldPos = pos.clone().add(zoneGroup.position);
            this.interactables.push({
                id: `vowel-${vowel.id}`,
                type: 'vowel',
                title: `Vowel: ${vowel.name} (${vowel.hebrewName})`,
                subtitle: `Sound: ${vowel.sound}`,
                position: worldPos,
                meshGroup: vGroup,
                dataRef: vowel
            });
        });
        this.scene.add(zoneGroup);
    }
    buildZone3Shuk() {
        const zoneGroup = new THREE.Group();
        zoneGroup.position.set(0, 0, 26);
        const woodMat = new THREE.MeshStandardMaterial({
            color: 0x6e4624,
            roughness: 0.8
        });
        const canopyMat = new THREE.MeshStandardMaterial({
            color: 0xc43b27,
            roughness: 0.7
        });
        const stallConfigs = [
            {
                vocabId: 'v12',
                pos: new THREE.Vector3(-7, 0, 0),
                title: 'Mayim (Water)',
                desc: 'Fresh drinks & water stall'
            },
            {
                vocabId: 'v13',
                pos: new THREE.Vector3(-2.2, 0, -2),
                title: 'Lechem (Bread)',
                desc: 'Warm Challah & Pita'
            },
            {
                vocabId: 'v14',
                pos: new THREE.Vector3(2.2, 0, -2),
                title: 'Tapuach (Apple)',
                desc: 'Crisp fresh fruit stall'
            },
            {
                vocabId: 'v16',
                pos: new THREE.Vector3(7, 0, 0),
                title: 'Falafel',
                desc: 'Hot Israeli street food'
            }
        ];
        stallConfigs.forEach(({ vocabId, pos, title, desc })=>{
            const stallGroup = new THREE.Group();
            stallGroup.position.copy(pos);
            const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 1.4), woodMat);
            counter.position.y = 0.45;
            const post1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 8), woodMat);
            post1.position.set(-1.1, 1.25, -0.6);
            const post2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 8), woodMat);
            post2.position.set(1.1, 1.25, -0.6);
            const post3 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), woodMat);
            post3.position.set(-1.1, 1.1, 0.6);
            const post4 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), woodMat);
            post4.position.set(1.1, 1.1, 0.6);
            const roof = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 1.8), canopyMat);
            roof.position.set(0, 2.4, 0);
            roof.rotation.x = 0.12;
            const crate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.6), woodMat);
            crate.position.set(-0.5, 1.05, 0);
            const vocab = HEBREW_VOCABULARY.find((v)=>v.id === vocabId) || HEBREW_VOCABULARY[0];
            const signTex = this.createProceduralCanvasTexture(vocab.hebrew, vocab.transliteration, '#fce0b6');
            const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.7), new THREE.MeshBasicMaterial({
                map: signTex
            }));
            sign.position.set(0, 2.9, 0.1);
            stallGroup.add(counter, post1, post2, post3, post4, roof, crate, sign);
            zoneGroup.add(stallGroup);
            const worldPos = pos.clone().add(zoneGroup.position);
            this.interactables.push({
                id: `shuk-${vocabId}`,
                type: 'vocab',
                title: `The Shuk: ${vocab.hebrew} (${vocab.transliteration})`,
                subtitle: `Meaning: ${vocab.english}`,
                position: worldPos,
                meshGroup: stallGroup,
                dataRef: vocab
            });
        });
        const npcGroup = new THREE.Group();
        npcGroup.position.set(0, 0, 4);
        const npcSkin = new THREE.MeshStandardMaterial({
            color: 0xc9946d
        });
        const npcRobe = new THREE.MeshStandardMaterial({
            color: 0x964b00
        });
        const npcHead = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), npcSkin);
        npcHead.position.y = 1.75;
        const npcBody = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 1.0, 16), npcRobe);
        npcBody.position.y = 1.1;
        const npcHat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 16), new THREE.MeshStandardMaterial({
            color: 0x222222
        }));
        npcHat.position.y = 2.0;
        npcGroup.add(npcHead, npcBody, npcHat);
        zoneGroup.add(npcGroup);
        this.interactables.push({
            id: 'npc-avraham',
            type: 'npc',
            title: 'Avraham the Shuk Merchant',
            subtitle: 'Ask about market words, bargaining, and Israeli food!',
            position: new THREE.Vector3(0, 0, 30),
            meshGroup: npcGroup,
            dataRef: {
                name: 'Avraham',
                greeting: 'Shalom chaver! Welcome to the Shuk!'
            }
        });
        this.scene.add(zoneGroup);
    }
    buildZone4GrammarCitadel() {
        const zoneGroup = new THREE.Group();
        zoneGroup.position.set(-28, 0, 0);
        const stoneMat = new THREE.MeshStandardMaterial({
            color: 0xdfd3be,
            roughness: 0.65
        });
        const goldMat = new THREE.MeshStandardMaterial({
            color: 0xe6b800,
            roughness: 0.3,
            metalness: 0.6
        });
        const templeBase = new THREE.Mesh(new THREE.BoxGeometry(16, 0.8, 14), stoneMat);
        templeBase.position.y = 0.4;
        zoneGroup.add(templeBase);
        for (let x of [
            -6,
            -2,
            2,
            6
        ]){
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 6, 16), stoneMat);
            col.position.set(x, 3.8, 5);
            const cap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.4, 1.4), goldMat);
            cap.position.set(x, 6.9, 5);
            zoneGroup.add(col, cap);
        }
        const pediment = new THREE.Mesh(new THREE.BoxGeometry(16.5, 1.2, 3), stoneMat);
        pediment.position.set(0, 7.5, 5);
        zoneGroup.add(pediment);
        const shoreshLesson = GRAMMAR_LESSONS[0];
        const mon1Group = new THREE.Group();
        mon1Group.position.set(-3.5, 0.8, 0);
        const m1Base = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.5, 16), stoneMat);
        m1Base.position.y = 0.25;
        const tex1 = this.createProceduralCanvasTexture('כ-ת-ב', 'Root: Write (K-T-V)', '#eedcb5');
        const tablet1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 0.3), new THREE.MeshStandardMaterial({
            map: tex1
        }));
        tablet1.position.y = 1.7;
        mon1Group.add(m1Base, tablet1);
        zoneGroup.add(mon1Group);
        this.interactables.push({
            id: 'grammar-shoresh',
            type: 'grammar',
            title: `Shoresh Root: כ-ת-ב`,
            subtitle: shoreshLesson.summary,
            position: new THREE.Vector3(-31.5, 0.8, 0),
            meshGroup: mon1Group,
            dataRef: shoreshLesson
        });
        const genderLesson = GRAMMAR_LESSONS[1];
        const mon2Group = new THREE.Group();
        mon2Group.position.set(3.5, 0.8, 0);
        const m2Base = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.5, 16), stoneMat);
        m2Base.position.y = 0.25;
        const tex2 = this.createProceduralCanvasTexture('זָכָר / נְקֵבָה', 'Masculine & Feminine', '#eedcb5');
        const tablet2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 0.3), new THREE.MeshStandardMaterial({
            map: tex2
        }));
        tablet2.position.y = 1.7;
        mon2Group.add(m2Base, tablet2);
        zoneGroup.add(mon2Group);
        this.interactables.push({
            id: 'grammar-gender',
            type: 'grammar',
            title: `Grammar: Zachar & Nekeva`,
            subtitle: genderLesson.summary,
            position: new THREE.Vector3(-24.5, 0.8, 0),
            meshGroup: mon2Group,
            dataRef: genderLesson
        });
        this.scene.add(zoneGroup);
    }
    spawnShekelCoins() {
        const coinGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.08, 16);
        const coinMat = new THREE.MeshStandardMaterial({
            color: 0xffd700,
            metalness: 0.8,
            roughness: 0.2,
            emissive: 0x553a00
        });
        const positions = [
            [
                0,
                -8
            ],
            [
                0,
                -16
            ],
            [
                -2,
                -22
            ],
            [
                2,
                -22
            ],
            [
                8,
                0
            ],
            [
                16,
                0
            ],
            [
                20,
                -2
            ],
            [
                20,
                2
            ],
            [
                0,
                8
            ],
            [
                0,
                16
            ],
            [
                -3,
                20
            ],
            [
                3,
                20
            ],
            [
                -8,
                0
            ],
            [
                -16,
                0
            ],
            [
                -20,
                -2
            ],
            [
                -20,
                2
            ],
            [
                -5,
                -5
            ],
            [
                5,
                -5
            ],
            [
                -5,
                5
            ],
            [
                5,
                5
            ]
        ];
        positions.forEach(([x, z], idx)=>{
            const coinGroup = new THREE.Group();
            coinGroup.position.set(x, 0.8, z);
            const coin = new THREE.Mesh(coinGeo, coinMat);
            coin.rotation.z = Math.PI / 2;
            coinGroup.add(coin);
            coinGroup._coinActive = true;
            coinGroup._coinId = idx;
            this.shekelMeshes.push(coinGroup);
            this.scene.add(coinGroup);
        });
    }
    addPalmTree(parent, x, z) {
        const palm = new THREE.Group();
        palm.position.set(x, 0, z);
        const trunkMat = new THREE.MeshStandardMaterial({
            color: 0x7c5a3b,
            roughness: 0.9
        });
        const leafMat = new THREE.MeshStandardMaterial({
            color: 0x3d7e35,
            roughness: 0.6
        });
        for(let i = 0; i < 6; i++){
            const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.38 - i * 0.03, 0.42 - i * 0.03, 1.0, 8), trunkMat);
            seg.position.set(Math.sin(i * 0.25) * 0.2, i * 0.9 + 0.5, 0);
            palm.add(seg);
        }
        for(let a = 0; a < Math.PI * 2; a += Math.PI / 4){
            const frond = new THREE.Mesh(new THREE.ConeGeometry(0.6, 3.2, 5), leafMat);
            frond.position.set(0, 5.8, 0);
            frond.rotation.z = 1.1;
            frond.rotation.y = a;
            palm.add(frond);
        }
        parent.add(palm);
    }
    setupEventListeners() {
        window.addEventListener('keydown', this.handleKeyDown);
        window.addEventListener('keyup', this.handleKeyUp);
        window.addEventListener('resize', this.handleResize);
        const canvas = this.renderer.domElement;
        canvas.addEventListener('pointerdown', this.handleCanvasPointerDown);
        canvas.addEventListener('pointermove', this.handleCanvasPointerMove);
        canvas.addEventListener('pointerup', this.handleCanvasPointerUp);
        canvas.addEventListener('pointercancel', this.handleCanvasPointerUp);
    }
    handleKeyDown = (e)=>{
        this.keys[e.key.toLowerCase()] = true;
        if (e.key === ' ' || e.key.toLowerCase() === 'e') {
            if (this.activeTarget) {
                this.onTargetChange?.(this.activeTarget);
            }
        }
    };
    handleKeyUp = (e)=>{
        this.keys[e.key.toLowerCase()] = false;
    };
    handleCanvasPointerDown = (e)=>{
        this.isCanvasPointerDown = true;
        this.pointerDownScreenPos = {
            x: e.clientX,
            y: e.clientY
        };
        this.touchDragInput = {
            x: 0,
            y: 0
        };
    };
    handleCanvasPointerMove = (e)=>{
        if (!this.isCanvasPointerDown) return;
        const dx = e.clientX - this.pointerDownScreenPos.x;
        const dy = e.clientY - this.pointerDownScreenPos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 15) {
            this.targetDestination = null;
            if (this.destinationRing) this.destinationRing.material.opacity = 0;
            const angle = Math.atan2(dy, dx);
            const intensity = Math.min(dist / 80, 1.0);
            this.touchDragInput = {
                x: Math.cos(angle) * intensity,
                y: Math.sin(angle) * intensity
            };
        }
    };
    handleCanvasPointerUp = (e)=>{
        if (!this.isCanvasPointerDown) return;
        this.isCanvasPointerDown = false;
        const dx = e.clientX - this.pointerDownScreenPos.x;
        const dy = e.clientY - this.pointerDownScreenPos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        this.touchDragInput = {
            x: 0,
            y: 0
        };
        if (dist < 15 && this.container && this.groundMesh) {
            const rect = this.container.getBoundingClientRect();
            this.pointerCoord.x = (e.clientX - rect.left) / rect.width * 2 - 1;
            this.pointerCoord.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            this.canvasRaycaster.setFromCamera(this.pointerCoord, this.camera);
            const hits = this.canvasRaycaster.intersectObject(this.groundMesh);
            if (hits.length > 0) {
                const hitPoint = hits[0].point;
                const dFromCenter = Math.sqrt(hitPoint.x * hitPoint.x + hitPoint.z * hitPoint.z);
                if (dFromCenter <= 48) {
                    this.targetDestination = new THREE.Vector3(hitPoint.x, 0, hitPoint.z);
                    if (this.destinationRing) {
                        this.destinationRing.position.set(hitPoint.x, 0.03, hitPoint.z);
                        this.destinationRing.material.opacity = 0.85;
                    }
                }
            }
        }
    };
    handleResize = ()=>{
        if (!this.container || this.isDisposed) return;
        const width = this.container.clientWidth || 800;
        const height = this.container.clientHeight || 600;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    };
    teleportToZone(zone) {
        this.targetDestination = null;
        if (this.destinationRing) this.destinationRing.material.opacity = 0;
        switch(zone){
            case 'letters':
                this.avatarGroup.position.set(-2, 0, -33);
                this.avatarGroup.rotation.y = Math.PI;
                break;
            case 'vowels':
                this.avatarGroup.position.set(25, 0, -2);
                this.avatarGroup.rotation.y = -Math.PI / 2;
                break;
            case 'shuk':
                this.avatarGroup.position.set(-2, 0, 22);
                this.avatarGroup.rotation.y = 0;
                break;
            case 'grammar':
                this.avatarGroup.position.set(-27, 0, 0);
                this.avatarGroup.rotation.y = Math.PI / 2;
                break;
        }
    }
    update(delta) {
        this.totalElapsed += delta;
        let moveX = 0;
        let moveZ = 0;
        if (this.keys['w'] || this.keys['arrowup']) moveZ -= 1;
        if (this.keys['s'] || this.keys['arrowdown']) moveZ += 1;
        if (this.keys['a'] || this.keys['arrowleft']) moveX -= 1;
        if (this.keys['d'] || this.keys['arrowright']) moveX += 1;
        if (Math.abs(this.joystickInput.x) > 0.04) moveX += this.joystickInput.x;
        if (Math.abs(this.joystickInput.y) > 0.04) moveZ += this.joystickInput.y;
        if (Math.abs(this.touchDragInput.x) > 0.04) moveX += this.touchDragInput.x;
        if (Math.abs(this.touchDragInput.y) > 0.04) moveZ += this.touchDragInput.y;
        if (this.targetDestination && Math.abs(moveX) < 0.05 && Math.abs(moveZ) < 0.05) {
            const dx = this.targetDestination.x - this.avatarGroup.position.x;
            const dz = this.targetDestination.z - this.avatarGroup.position.z;
            const distToDest = Math.sqrt(dx * dx + dz * dz);
            if (distToDest > 0.6) {
                moveX = dx / distToDest;
                moveZ = dz / distToDest;
            } else {
                this.targetDestination = null;
                if (this.destinationRing) {
                    this.destinationRing.material.opacity = 0;
                }
            }
        }
        const inputLength = Math.sqrt(moveX * moveX + moveZ * moveZ);
        this.isMoving = inputLength > 0.05;
        if (this.destinationRing && this.destinationRing.material.opacity > 0) {
            const mat = this.destinationRing.material;
            mat.opacity = Math.max(0, mat.opacity - delta * 0.25);
            this.destinationRing.rotation.z += delta * 2;
        }
        if (this.isMoving) {
            this.idleTime = 0;
            moveX /= inputLength;
            moveZ /= inputLength;
            const targetAngle = Math.atan2(moveX, moveZ);
            let angleDiff = targetAngle - this.avatarGroup.rotation.y;
            while(angleDiff > Math.PI)angleDiff -= Math.PI * 2;
            while(angleDiff < -Math.PI)angleDiff += Math.PI * 2;
            this.avatarGroup.rotation.y += angleDiff * Math.min(1.0, delta * 14);
            const speedMultiplier = this.isSprinting ? 1.55 : 1.0;
            const currentSpeed = this.playerSpeed * speedMultiplier * Math.min(inputLength, 1.0);
            this.avatarGroup.position.x += moveX * currentSpeed * delta;
            this.avatarGroup.position.z += moveZ * currentSpeed * delta;
            const distFromCenter = Math.sqrt(this.avatarGroup.position.x ** 2 + this.avatarGroup.position.z ** 2);
            if (distFromCenter > 45) {
                this.avatarGroup.position.x = this.avatarGroup.position.x / distFromCenter * 45;
                this.avatarGroup.position.z = this.avatarGroup.position.z / distFromCenter * 45;
            }
            this.walkCycle += delta * (this.isSprinting ? 15 : 11);
            const swing = Math.sin(this.walkCycle) * (this.isSprinting ? 0.75 : 0.62);
            this.leftLeg.rotation.x = swing;
            this.rightLeg.rotation.x = -swing;
            this.leftShin.rotation.x = Math.max(0, -swing * 0.85);
            this.rightShin.rotation.x = Math.max(0, swing * 0.85);
            this.leftArm.rotation.x = -swing * 0.7;
            this.rightArm.rotation.x = swing * 0.7;
            this.leftForearm.rotation.x = 0.25 + Math.abs(swing) * 0.35;
            this.rightForearm.rotation.x = 0.25 + Math.abs(swing) * 0.35;
            this.avatarBody.position.y = Math.abs(Math.sin(this.walkCycle * 2)) * 0.07;
            this.avatarBody.rotation.y = Math.sin(this.walkCycle) * 0.08;
            this.stepSoundTimer += delta * (this.isSprinting ? 1.4 : 1.0);
            if (this.stepSoundTimer > 0.34) {
                this.stepSoundTimer = 0;
                playStepSound();
            }
        } else {
            this.idleTime += delta;
            const breath = Math.sin(this.idleTime * 2.4) * 0.015;
            this.leftLeg.rotation.x = THREE.MathUtils.damp(this.leftLeg.rotation.x, 0, 8, delta);
            this.rightLeg.rotation.x = THREE.MathUtils.damp(this.rightLeg.rotation.x, 0, 8, delta);
            this.leftShin.rotation.x = THREE.MathUtils.damp(this.leftShin.rotation.x, 0, 8, delta);
            this.rightShin.rotation.x = THREE.MathUtils.damp(this.rightShin.rotation.x, 0, 8, delta);
            this.leftArm.rotation.x = THREE.MathUtils.damp(this.leftArm.rotation.x, 0, 8, delta);
            this.rightArm.rotation.x = THREE.MathUtils.damp(this.rightArm.rotation.x, 0, 8, delta);
            this.leftForearm.rotation.x = THREE.MathUtils.damp(this.leftForearm.rotation.x, 0.15, 8, delta);
            this.rightForearm.rotation.x = THREE.MathUtils.damp(this.rightForearm.rotation.x, 0.15, 8, delta);
            this.avatarBody.position.y = THREE.MathUtils.damp(this.avatarBody.position.y, breath, 6, delta);
            this.avatarBody.rotation.y = THREE.MathUtils.damp(this.avatarBody.rotation.y, 0, 8, delta);
            this.headGroup.rotation.y = Math.sin(this.idleTime * 0.8) * 0.04;
        }
        const dampFactor = 1 - Math.exp(-5.5 * delta);
        const targetCamX = this.avatarGroup.position.x + this.cameraOffset.x;
        const targetCamY = this.avatarGroup.position.y + this.cameraOffset.y;
        const targetCamZ = this.avatarGroup.position.z + this.cameraOffset.z;
        this.camera.position.x += (targetCamX - this.camera.position.x) * dampFactor;
        this.camera.position.y += (targetCamY - this.camera.position.y) * dampFactor;
        this.camera.position.z += (targetCamZ - this.camera.position.z) * dampFactor;
        this.cameraTarget.copy(this.avatarGroup.position).add(new THREE.Vector3(0, 1.6, 0));
        this.camera.lookAt(this.cameraTarget);
        let closestTarget = null;
        let closestDist = 5.2;
        for (const target of this.interactables){
            const d = this.avatarGroup.position.distanceTo(target.position);
            if (d < closestDist) {
                closestDist = d;
                closestTarget = target;
            }
        }
        if (closestTarget !== this.activeTarget) {
            this.activeTarget = closestTarget;
            this.onTargetChange?.(this.activeTarget);
        }
        const elapsed = this.totalElapsed;
        for (const coinGroup of this.shekelMeshes){
            if (coinGroup._coinActive) {
                coinGroup.rotation.y = elapsed * 3.0;
                coinGroup.position.y = 0.8 + Math.sin(elapsed * 4 + coinGroup._coinId) * 0.12;
                if (this.avatarGroup.position.distanceTo(coinGroup.position) < 1.6) {
                    coinGroup._coinActive = false;
                    coinGroup.visible = false;
                    playPickupSound();
                    this.onCollectShekel?.(10);
                }
            }
        }
    }
    afterDraw(cb) {
        const gl = this.renderer.getContext();
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = ()=>{
            if (this.isDisposed) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
                this.frameId = window.setTimeout(poll, 5);
            } else {
                if (sync) gl.deleteSync(sync);
                this.frameId = window.setTimeout(cb, 80);
            }
        };
        this.frameId = window.setTimeout(poll, 5);
    }
    startLoop() {
        const tick = ()=>{
            if (this.isDisposed) return;
            const now = performance.now();
            const delta = Math.min((now - this.lastTime) / 1000, 0.1);
            this.lastTime = now;
            this.update(delta);
            this.renderer.render(this.scene, this.camera);
            if (this.isSoftwareGl) {
                this.afterDraw(tick);
            } else {
                this.frameId = requestAnimationFrame(tick);
            }
        };
        if (this.isSoftwareGl) {
            this.afterDraw(tick);
        } else {
            this.frameId = requestAnimationFrame(tick);
        }
    }
    dispose() {
        this.isDisposed = true;
        cancelAnimationFrame(this.frameId);
        clearTimeout(this.frameId);
        window.removeEventListener('keydown', this.handleKeyDown);
        window.removeEventListener('keyup', this.handleKeyUp);
        window.removeEventListener('resize', this.handleResize);
        const canvas = this.renderer.domElement;
        if (canvas) {
            canvas.removeEventListener('pointerdown', this.handleCanvasPointerDown);
            canvas.removeEventListener('pointermove', this.handleCanvasPointerMove);
            canvas.removeEventListener('pointerup', this.handleCanvasPointerUp);
            canvas.removeEventListener('pointercancel', this.handleCanvasPointerUp);
        }
        try {
            this.renderer.dispose();
            if (this.container && this.renderer.domElement.parentElement === this.container) {
                this.container.removeChild(this.renderer.domElement);
            }
        } catch (e) {
            console.warn('Error during Three.js disposal:', e);
        }
    }
}
