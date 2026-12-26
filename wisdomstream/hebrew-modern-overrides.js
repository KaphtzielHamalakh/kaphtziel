/* WisdomStream contemporary Hebrew renderings. Reviewed against the public-domain Hebrew Tanach with Nikkud. */
(function () {
  const revisions = {
  "ws-004672ea7eeca2b694": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 49:9–12",
    "text": "For the ransom of their nefesh (living self) is too costly; it remains beyond reach forever.\nNo one can live on forever and never see the grave.\nFor we see that the wise die; fools and the thoughtless perish together and leave their wealth to others.\nIn their minds their houses are eternal, their dwellings last for generations. They name lands after themselves."
  },
  "ws-00c27d82ceb235f2db": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:9–12",
    "text": "God rebuked the Sea of Reeds, and it dried up; God led them through the depths as through a wilderness.\nGod saved them from those who hated them and redeemed them from the grip of enemies.\nThe waters covered their adversaries; none of them remained.\nThen they trusted God's words and sang God's praise."
  },
  "ws-00fcf610fb1542ccb4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 33:13–16",
    "text": "From heaven the Eternal looks down and sees all humanity.\nFrom the divine dwelling place God watches all who inhabit the earth.\nThe One who forms their hearts together understands all their deeds.\nA king is not saved by the size of his army; a mighty warrior is not rescued by great strength."
  },
  "ws-0102a750b482a4f5d0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 61:1–4",
    "text": "For the music leader, with stringed instruments. Of David.\nHear my cry, God; attend to my tefillah (prayer).\nFrom the end of the earth I call to You as my heart grows faint. Lead me to a rock that is higher than I am.\nFor You have been my refuge, a tower of strength against the enemy."
  },
  "ws-010ffe9402f197209f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:3–4",
    "text": "For I was once my father's son, tender and dear to my mother.\nHe taught me and said, “Let your heart hold fast to my words. Guard my instructions and live."
  },
  "ws-01238e4dc116e1e5c3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:65–68",
    "text": "You have treated your servant well, YHWH, according to your word.\nTeach me good discernment and knowledge, for I trust your mitzvot.\nBefore I suffered I wandered; now I keep your promise.\nYou are good and do good; teach me your statutes."
  },
  "ws-01dbb0bf43094624c2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:33",
    "text": "Whoever listens to me will live in safety, at ease without fear of harm.”"
  },
  "ws-01f5c6f4233b66b8bc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:5–6",
    "text": "Thorns and traps line the path of the crooked; those who safeguard their lives stay far from them.\nGuide a child according to their own way; even when they grow old, they will not depart from it."
  },
  "ws-0228b858e8d3484b33": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 73:13–16",
    "text": "Surely I have kept my heart pure for nothing and washed my hands in innocence.\nI have been afflicted all day and rebuked every morning.\nHad I said, “I will speak this way,” I would have betrayed the generation of Your children.\nI pondered how to understand this, but it was a wearisome task in my eyes,"
  },
  "ws-0232b42a771d57c160": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 90:17",
    "text": "May the graciousness of Adonai our God rest upon us. Establish the work of our hands for us; establish the work of our hands."
  },
  "ws-0320eb43b6b585d7ff": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:17–18",
    "text": "haughty eyes, a lying tongue, and hands that shed innocent blood;\na heart that devises harmful schemes, feet that hurry to do evil;"
  },
  "ws-0380a81a0cd280f72f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:13–14",
    "text": "Disregard a teaching and incur a debt; respect a mitzvah (instruction) and be rewarded.\nThe Torah (teaching) of the wise is a spring of life, turning people away from the snares of death."
  },
  "ws-03a108ca702691f3ca": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 25:17–20",
    "text": "The troubles in my heart have grown; bring me out of my distress.\nSee my suffering and struggle, and lift away all my wrongs.\nSee how many enemies I have, how violently they hate me.\nGuard my life and rescue me; do not let me be disgraced, for I have taken refuge in you."
  },
  "ws-03b5ba55c7e7906362": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 64:9–11",
    "text": "Their own tongues bring about their downfall; all who see them shake their heads.\nEveryone will stand in awe, declare the work of God, and reflect on what God has done.\nThe righteous will rejoice in the Eternal and take refuge in God, and all the upright in heart will glory."
  },
  "ws-03c3f16f9a793056df": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:17–18",
    "text": "A wicked messenger falls into trouble; a faithful envoy brings healing.\nPoverty and shame accompany the rejection of discipline; those who heed correction are honored."
  },
  "ws-03d1236bf5c936c1c8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 87:1–4",
    "text": "Of the children of Korach. A psalm, a song. God's foundation is upon the holy mountains.\nThe Eternal loves the gates of Zion more than all the dwellings of Jacob.\nGlorious things are spoken of you, city of God. Selah.\nI will mention Rahab (Egypt) and Babylon among those who know me; look, Philistia and Tyre, with Cush: this one was born there."
  },
  "ws-043d6d869bb1cdcfd0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:3–4",
    "text": "One who loves wisdom delights their father; one who associates with sex workers squanders wealth.\nA king establishes a land through justice; one who demands gifts tears it down."
  },
  "ws-04490e2455ab27c4be": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 51:21",
    "text": "Then You will delight in righteous sacrifices, burnt offerings, and whole offerings; then bulls will be offered upon Your altar."
  },
  "ws-0459b61b7ec389d75f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 21:5–8",
    "text": "He asked You for life; You gave it to him, length of days forever and ever.\nHis glory is great through Your deliverance; You bestow splendor and majesty upon him.\nYou make him a blessing forever, gladdening him with the joy of Your presence.\nFor the king trusts in the Eternal; through the chesed (steadfast love) of the Most High, he will not be shaken."
  },
  "ws-05399c887a695b454e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 40:9–12",
    "text": "I delight in doing Your will, my God; Your Torah (teaching) is deep within me.\nI have proclaimed tzedek (righteousness) in the great assembly. Look, I have not restrained my lips; You know, Eternal One.\nI have not concealed Your righteousness in my heart. I have spoken of Your emunah (faithfulness) and Your deliverance; I have not hidden Your chesed (steadfast love) and Your truth from the great assembly.\nYou, Eternal One, will not withhold Your rachamim (compassion) from me; Your steadfast love and truth will always protect me."
  },
  "ws-058ae36b1ab3c9449d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 4:5–8",
    "text": "Tremble, and do no wrong. Speak within your hearts on your beds, and be still. Selah.\nOffer righteous sacrifices, and trust in the Eternal One.\nMany say, 'Who will show us good?' Lift the light of Your face toward us, Eternal One.\nYou have put more joy in my heart than they have when their grain and wine abound."
  },
  "ws-05c3ae83e0814ac49f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:17–20",
    "text": "God reached down from on high and took hold of me, drew me out of deep waters.\nGod rescued me from my powerful enemy and from those who hated me, for they were stronger than I.\nThey confronted me on the day of my disaster, but the Eternal became my support.\nGod brought me out into open space and set me free, because God delighted in me."
  },
  "ws-062b5ee0e004143283": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 147:5–8",
    "text": "Great is our sovereign, abundant in strength; God's understanding is beyond number.\nYHWH lifts up the humble and brings the wicked down to the ground.\nSing to YHWH with gratitude; make music to our God on the lyre.\nWho covers the heavens with clouds, prepares rain for the earth, and makes grass grow on the mountains."
  },
  "ws-0637e8198b4732ee0a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 49:5–8",
    "text": "I will incline my ear to a proverb and unfold my riddle to the music of a lyre.\nWhy should I fear in days of trouble, when the wrongdoing of those who follow at my heels surrounds me?\nThey trust in their wealth and boast of their abundant riches.\nNo one can redeem a sibling or give God a ransom for their life."
  },
  "ws-0662f190ad2f74335a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 27:5–8",
    "text": "For God will shelter me in a sukkah (shelter) on the day of trouble, hide me in the privacy of the divine tent, and lift me onto a rock.\nNow my head will rise above the enemies surrounding me. I will bring offerings of glad shouts in God's tent; I will sing and make music to the Eternal.\nHear my voice, Eternal One, when I call; be gracious to me and answer.\nMy heart has heard your call: Seek my face. Your face, Eternal One, I seek."
  },
  "ws-06765266e817f27bd7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:25–28",
    "text": "Please, YHWH, hoshia na, save us! Please, YHWH, grant us success!\nBlessed is the one who comes in YHWH's name; we bless you from the house of YHWH.\nYHWH is God and has given us light; bind the festival offering with cords, up to the horns of the altar.\nYou are my God, and I thank you; my God, I exalt you."
  },
  "ws-06a5920d65931babb5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 94:13–16",
    "text": "giving them relief from days of hardship until a pit is dug for the wicked.\nFor the Eternal will not cast off God's people or abandon God's heritage.\nJudgment will return to tzedek (justice), and all the upright of heart will follow it.\nWho will stand up for me against those who do evil? Who will take my side against those who cause harm?"
  },
  "ws-06cd3755a366778445": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 113:1–4",
    "text": "Hallelu-Yah! Praise, servants of YHWH; praise the sacred name.\nMay YHWH's name be blessed from this moment and forever.\nFrom sunrise to sunset, may the name of YHWH be praised.\nYHWH is high above all nations; God's glory reaches above the heavens."
  },
  "ws-073cb00f2135a8a7a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:11–12",
    "text": "A fool lets their whole ruach (spirit) burst out; a wise person holds it back and calms it.\nWhen a ruler listens to lies, all their attendants become wicked."
  },
  "ws-076ef3fb96a1be21ff": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 141:9–10",
    "text": "Protect me from the trap they have set for me, from the snares of those who do harm.\nLet the wicked fall together into their own nets, while I pass safely by."
  },
  "ws-079992ac73b2a808ec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:35",
    "text": "A king favors a capable servant; royal anger falls on one who brings shame."
  },
  "ws-07b8b065d60e25e067": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:53–56",
    "text": "God led them in safety so they did not fear; the sea covered their enemies.\nGod brought them to the sacred territory, to the mountain God's right hand had acquired.\nGod drove nations out before them, allotted them land by measuring line as an inheritance, and settled the tribes of Israel in their tents.\nYet they tested and rebelled against God Most High and did not keep God's testimonies."
  },
  "ws-07c980ecdc879a23b3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:11–12",
    "text": "A person's insight makes them slow to anger; their glory is in overlooking an offense.\nA king's anger is a young lion's roar; his favor is dew on the grass."
  },
  "ws-08576ff84861047d57": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 116:9–12",
    "text": "I will walk in the presence of YHWH in the lands of the living.\nI held on to trust even when I said, “I am suffering greatly.”\nIn my alarm I said, “All people are unreliable.”\nWhat can I give back to YHWH for all the goodness I have received?"
  },
  "ws-08969f5277a6220556": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 48:13–15",
    "text": "Circle Zion, walk around her, and count her towers.\nPay attention to her ramparts, examine her palaces, so that you can tell a future generation:\nThis is God, our God forever and ever, who will guide us until death."
  },
  "ws-08a083720d1a7aa53f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 116:17–19",
    "text": "I will offer you a sacrifice of gratitude and call on the name of YHWH.\nI will fulfill my vows to YHWH in the presence of all God's people.\nIn the courtyards of YHWH's house, in your midst, Jerusalem. Hallelu-Yah!"
  },
  "ws-08d21fcd629a6c100a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 130:5–8",
    "text": "I wait for YHWH; my nefesh waits, and I hope in God's word.\nMy soul waits for Adonai more than watchkeepers wait for morning, more than watchkeepers wait for morning.\nIsrael, hope in YHWH, for with YHWH is chesed, lovingkindness, and abundant redemption.\nGod will redeem Israel from all its wrongdoing."
  },
  "ws-08d3f30bb69c9b3c83": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:49–52",
    "text": "Who can live and never see death? Who can rescue their nefesh (living self) from the hand of sheol (realm of the dead)? Selah.\nWhere is Your former chesed (steadfast love), Adonai (Divine Sovereign), which You swore to David in Your emunah (faithfulness)?\nRemember, Adonai, the insults directed at Your servants, how I carry in my heart the scorn of so many peoples,\nthe taunts of Your enemies, Eternal One, who have mocked the footsteps of Your anointed one."
  },
  "ws-08de15cd4b46b444e4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 66:13–16",
    "text": "I will come into Your house with burnt offerings; I will fulfill my vows to You,\nthose which my lips uttered, which my mouth spoke when I was in distress.\nI will offer You the burnt offerings of fattened animals, with the smoke of rams; I will offer cattle with goats. Selah.\nCome and listen, all who stand in awe of God, and let me tell what God has done for my nefesh (living self)."
  },
  "ws-08e2e6f811c018e9c0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 25:1–4",
    "text": "Of David. To you, Eternal One, I lift my nefesh (living self).\nMy God, I trust you; do not let me be put to shame or let my enemies celebrate my defeat.\nLet none who hope in you be disgraced. Let shame fall on those who betray without cause.\nShow me your ways, Eternal One; teach me your paths."
  },
  "ws-0967f06d87e18b2167": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 67:5–8",
    "text": "Let nations rejoice and sing for joy, for You judge peoples fairly and guide the nations upon earth. Selah.\nMay the peoples thank You, God; may all the peoples thank You.\nThe earth has given her harvest. May God, our God, bless us.\nMay God bless us, and may all the ends of the earth stand in awe of God."
  },
  "ws-096b8acc8295f612e1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 94:21–23",
    "text": "They band together against the life of a righteous person and condemn innocent blood.\nThe Eternal became my stronghold; my God became the rock of my refuge.\nGod will turn their wrongdoing back upon them and bring them to an end through their own evil; the Eternal our God will bring them to an end."
  },
  "ws-09835ec756a0092453": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 42:5–8",
    "text": "I remember these things and pour out my nefesh (living self): how I walked in the crowd and led the procession to the house of God, with voices of joy and thanksgiving, a festive multitude.\nWhy are you bowed down, my nefesh (living self)? Why are you in turmoil within me? Hope in God, for I will yet give thanks for the saving help of God's presence.\nMy God, my nefesh (living self) is bowed down within me. So I remember You from the land of the Jordan and the Hermon ranges, from Mount Mitzar.\nTehom (the deep) calls to tehom at the sound of Your waterfalls. All Your breakers and waves have swept over me."
  },
  "ws-099a6d32f7f541d5dc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:22–24",
    "text": "What do people get from all their work and the striving of their hearts as they labor under the sun?\nAll their days are painful, their work brings frustration, and even at night their hearts do not rest. This, too, is hevel (vapor, fleeting breath).\nNothing is better for a person than to eat, drink, and let their nefesh (living self) experience goodness in their work. I saw that even this comes from the hand of God."
  },
  "ws-09a3caa179d86cfb18": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 34:1–4",
    "text": "Of David, when he changed his behavior before Abimelech, who drove him away, and he left.\nI will bless the Eternal at every moment; praise of God will always be on my lips.\nMy nefesh (living self) takes pride in the Eternal; let the humble hear and rejoice.\nDeclare the greatness of the Eternal with me; let us lift the divine name together."
  },
  "ws-09cb76a053daa91dcd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:25–26",
    "text": "Anxiety weighs down the heart; a kind word brings it joy.\nThe righteous carefully guide their neighbors; the path of the wicked leads them astray."
  },
  "ws-09ea60a7db2398428a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 12:9",
    "text": "The wicked prowl on every side when baseness is honored among human beings."
  },
  "ws-0a1cb0ec43519be64e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:37–40",
    "text": "Observe the person of integrity and look at the upright; a future awaits those who seek shalom (peace).\nBut those who rebel will be destroyed together; the future of the wicked will be cut off.\nThe deliverance of the righteous comes from the Eternal, their stronghold in a time of distress.\nThe Eternal helps and rescues them, delivers them from the wicked and saves them, because they have taken refuge in God."
  },
  "ws-0a34c6aeee1dfc9ee3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 121:1–4",
    "text": "A song for the ascents. I lift my eyes toward the mountains. Where will my help come from?\nMy help comes from YHWH, maker of heaven and earth.\nMay God keep your foot from slipping; may your guardian never doze.\nThe guardian of Israel neither dozes nor sleeps."
  },
  "ws-0aa6c11ab36ebae0b9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 86:9–12",
    "text": "All the nations You made will come and bow before You, Adonai, and honor Your name.\nFor You are great and do wonders; You alone are God.\nTeach me Your way, Eternal One, and I will walk in Your truth. Unify my heart to stand in awe of Your name.\nI will thank You, Adonai, my God, with my whole heart, and honor Your name forever."
  },
  "ws-0b3149747cbecbc2fd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:37",
    "text": "The descendants of God's servants will inherit her, and those who love God's name will dwell there."
  },
  "ws-0b648352281c9cbbd0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:19–20",
    "text": "A beloved doe, a graceful mountain goat: may her breasts satisfy you always; may you be ever enchanted by her love.\nWhy, my child, be enchanted by someone outside your covenant and embrace the bosom of a stranger?"
  },
  "ws-0b9d05324d644d66ae": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:1–2",
    "text": "A gentle response turns anger aside; a hurtful word stirs it up.\nThe speech of the wise makes knowledge appealing; the mouths of fools pour out folly."
  },
  "ws-0bab479fd01acd29a2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:17–18",
    "text": "A friend loves at all times; a sibling is born for times of hardship.\nA person without discernment shakes hands to become a guarantor on behalf of a neighbor."
  },
  "ws-0bb4d33d444bcf5db4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 79:5–8",
    "text": "How long, Eternal One? Will You be angry forever? Will Your jealousy burn like fire?\nPour out Your fury upon the nations that do not know You and upon kingdoms that have not called on Your name.\nFor they have devoured Jacob and laid waste to Jacob's dwelling.\nDo not hold the wrongdoings of former generations against us. Let Your rachamim (compassion) come quickly to meet us, for we have been brought very low."
  },
  "ws-0bf8588f01ff533b35": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:7–8",
    "text": "For my mouth utters truth, and wrongdoing is abhorrent to my lips.\nAll my words are just; none of them are twisted or crooked."
  },
  "ws-0c13bf9dde0d91810d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:5–8",
    "text": "Let me see the flourishing of those you have chosen, rejoice in your people's joy, and celebrate with your inheritance.\nWe have sinned along with our ancestors; we have acted wrongly and done harm.\nOur ancestors in Egypt did not understand your wonders or remember your abundant chesed; they rebelled at the sea, at Yam Suf, the Sea of Reeds.\nYet God rescued them for the sake of the sacred name, to make divine strength known."
  },
  "ws-0c5f45b9b6cdf678ff": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 63:1–4",
    "text": "A psalm of David, when he was in the wilderness of Judah.\nGod, You are my God; I seek You at dawn. My nefesh (living self) thirsts for You, my flesh longs for You in a dry and exhausted land without water.\nSo I have beheld You in the sanctuary, seeing Your strength and Your kavod (glory).\nFor Your chesed (steadfast love) is better than life; my lips will praise You."
  },
  "ws-0c95bdfbe96803fb5f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 44:17–20",
    "text": "because of the voice of those who mock and revile, in the presence of enemies and those who seek revenge.\nAll this has come upon us, yet we have not forgotten You or been false to Your brit (covenant).\nOur heart has not turned back; our steps have not strayed from Your path,\nyet You have crushed us in the place of jackals and covered us with deep darkness."
  },
  "ws-0ce702e14021b50466": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 8:10–12",
    "text": "Then I saw the wicked buried, those who used to come and go from the holy place, and they were forgotten in the city where they had acted this way. This, too, is hevel (vapor, fleeting breath).\nWhen the sentence for an evil deed is not carried out quickly, people's hearts become filled with resolve to do evil.\nEven when someone who goes astray does evil a hundred times and is granted a long life, I know that goodness will come to those who stand in awe of God, who are reverent before the Divine."
  },
  "ws-0d16eb928fab10ea82": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:25–28",
    "text": "I say, my God, do not take me away halfway through my days. Your years continue from generation to generation.\nLong ago You laid the foundations of the earth; the heavens are the work of Your hands.\nThey will perish, but You will remain. All of them will wear out like clothes; like a garment You will change them, and they will pass away.\nBut You remain the same, and Your years will never end."
  },
  "ws-0d6ab182ebf33f47d0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:1–2",
    "text": "A wise child accepts a father's discipline; a scoffer ignores rebuke.\nPeople enjoy the good fruit of their words; the treacherous crave violence."
  },
  "ws-0d88fbeef30d27037e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 145:13–16",
    "text": "Your malchut endures through all ages; your dominion through every generation.\nYHWH supports everyone who falls and lifts up all who are bent down.\nThe eyes of all look to you in hope, and you give them their food in its time.\nYou open your hand and satisfy the needs of every living being."
  },
  "ws-0d9843604d7c1e5741": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:31–32",
    "text": "A strutting animal (possibly a rooster), a male goat, and a king against whom no one rises (the Hebrew is uncertain).\nIf you have acted foolishly by exalting yourself, or have been scheming, put your hand over your mouth."
  },
  "ws-0e14e6bef6833b8b9d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 139:5–8",
    "text": "Behind and before me you surround me, laying your hand upon me.\nSuch knowledge is too wonderful for me, too high for me to reach.\nWhere could I go from your ruach, your spirit? Where could I flee from your presence?\nIf I ascend to heaven, you are there; if I make my bed in Sheol, the realm of the dead, you are there too."
  },
  "ws-0e92cb43f4da84710f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:13–16",
    "text": "Many bulls surround me; powerful bulls of Bashan encircle me.\nThey open their mouths against me like a lion tearing prey and roaring.\nI am poured out like water, all my bones pull apart; my heart has become like wax melting within me.\nMy strength is dried up like a potsherd; my tongue sticks to my jaws. You lay me in the dust of death."
  },
  "ws-0ec34f14c55d160ab7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 88:13–16",
    "text": "Will Your wonders be known in darkness, Your righteousness in the land of forgetfulness?\nBut I cry out to You, Eternal One, and in the morning my prayer comes to meet You.\nWhy, Eternal One, do You reject my nefesh (living self)? Why do You hide Your face from me?\nI have been afflicted and near death since my youth; I have borne Your terrors and am overwhelmed."
  },
  "ws-0ed2733129d3616b0e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:13–16",
    "text": "You pushed me hard, aiming to make me fall, and YHWH helped me.\nYah is my strength and my song; God has become my deliverance.\nSounds of joy and deliverance fill the tents of the righteous: YHWH's right hand acts with strength.\nYHWH's right hand is raised high; YHWH's right hand acts with strength."
  },
  "ws-0ef88c3e4cfe6aa03f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:3–4",
    "text": "It is honorable to stay out of a quarrel; every fool rushes headlong into one.\nA lazy person will not plow in the cold season; at harvest they look for crops and find nothing."
  },
  "ws-0f44f0eb7014621be3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:5–6",
    "text": "Careful planning by the diligent leads to abundance; rushing headlong leads to want.\nTreasures gained through lies are a drifting hevel (vapor) for those pursuing death."
  },
  "ws-0f844ada9e996ca3e4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:19–20",
    "text": "I make them known to you today, so that your trust may rest in YHWH.\nHave I not written thirty sayings for you, filled with counsel and knowledge?"
  },
  "ws-0f89183bf13f2258d1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:25–26",
    "text": "Fear of people sets a trap; whoever trusts in the Divine will be secure.\nMany seek the favor of a ruler; a person's justice comes from the Divine."
  },
  "ws-0fca5a3a3361f4f469": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 144:1–4",
    "text": "Of David. Blessed is YHWH, my rock, who trains my hands for battle and my fingers for war.\nMy lovingkindness and fortress, my stronghold and rescuer, my shield and my refuge, who subdues my people beneath me.\nYHWH, what is a human being that you take notice, a mortal that you give thought to them?\nA human being is like hevel, a fleeting breath; their days are like a passing shadow."
  },
  "ws-104d8a7ef115826ce4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:17–18",
    "text": "Tilt your ear and hear the words of the wise; turn your heart toward my knowledge.\nIt is pleasant to keep these words within you and have them ready together on your lips."
  },
  "ws-10f23daeb5ce9ca7af": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:10–12",
    "text": "Do not say, “Why were the old days better than these?” Wisdom is not what prompted that question.\nWisdom is good alongside an inheritance, and an advantage to those who see the sun.\nWisdom offers shelter, as money offers shelter. The advantage of knowledge is that wisdom preserves the lives of those who possess it."
  },
  "ws-1102340f956dab871a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:19–20",
    "text": "A decaying tooth, an unsteady foot: trusting someone treacherous in a time of trouble.\nTaking away a coat on a cold day, pouring vinegar on soda: singing songs to a troubled heart."
  },
  "ws-11051d2f99ac631df4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:13–14",
    "text": "A poor person and an oppressor meet; the Divine gives light to the eyes of both.\nA king who judges the poor faithfully will establish the throne for all time."
  },
  "ws-11135cbc0da3c92c9e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 17:5–8",
    "text": "My steps hold firmly to Your tracks; my feet have not slipped.\nI call to You, God, because You answer me. Turn Your ear toward me and listen to my words.\nShow the wonder of Your chesed (steadfast love), You who save those seeking refuge at Your right hand from their attackers.\nGuard me like the pupil of an eye; shelter me in the shadow of Your wings."
  },
  "ws-111d1e151a139caadf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:49–52",
    "text": "Remember the word you gave your servant, on which you have made me hope.\nThis is my consolation in suffering: your promise has given me life.\nThe arrogant mock me relentlessly; I have not turned away from your Torah.\nI remember your ancient judgments, YHWH, and find comfort."
  },
  "ws-112575f068a1e9623e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:1–2",
    "text": "My child, if you have pledged security for your neighbor or shaken hands to guarantee a stranger's debt,\nyou have been ensnared by the words of your mouth, caught by your own promises."
  },
  "ws-11566764dde47900b3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 108:9–12",
    "text": "Gilead is mine and Manasseh is mine; Ephraim is the protection of my head, Judah my ruling staff.\nMoab is my washbasin; over Edom I cast my sandal; over Philistia I shout in triumph.”\nWho will bring me to the fortified city? Who will lead me to Edom?\nHave you not rejected us, God? You no longer go out with our armies."
  },
  "ws-1163e37b446b1c153a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:21–22",
    "text": "At the head of bustling crowds she calls; at the entrances to the city gates she speaks:\n“How long, inexperienced ones, will you love being naïve? How long will mockers delight in mockery and fools hate knowledge?"
  },
  "ws-1184654fa0f7766b9b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:81–84",
    "text": "My nefesh languishes for your deliverance; I hope in your word.\nMy eyes grow weary watching for your promise, asking, “When will you comfort me?”\nThough I have become like a wineskin shriveled in smoke, I have not forgotten your statutes.\nHow many days are left to your servant? When will you bring my persecutors to justice?"
  },
  "ws-11cf2bfc2dd3e36b8a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:19–20",
    "text": "Where words multiply, wrongdoing is never far away; those who restrain their speech show discernment.\nThe tongue of a righteous person is choice silver; the heart of the wicked is worth little."
  },
  "ws-125c71cef98125dffc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 4:7–9",
    "text": "Again I turned and saw hevel (vapor, fleeting breath) under the sun.\nThere is a person alone, with no one beside them, neither child nor sibling. There is no end to their work, and their eyes are never satisfied with wealth. “For whom am I working so hard and depriving my nefesh (living self) of goodness?” This, too, is hevel, a bitter task.\nTwo are better than one, because they receive a good reward for their labor."
  },
  "ws-12617a9fdc7db928a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:29–32",
    "text": "Remove the path of falsehood from me, and graciously grant me your Torah.\nI have chosen the path of emunah, faithfulness; I have set your judgments before me.\nI cling to your testimonies; YHWH, do not let me be ashamed.\nI will run along the path of your mitzvot, for you expand my heart."
  },
  "ws-12f85fd148d4eace2f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 53:5–7",
    "text": "Do those who do harm understand nothing? They devour my people as they eat bread and do not call upon God.\nThere they trembled with terror where there was no cause for fear, for God scattered the bones of those camped against you. You put them to shame, because God rejected them.\nMay deliverance for Israel come from Zion! When God restores the fortunes of God's people, Jacob will exult and Israel will rejoice."
  },
  "ws-13813643602b3b3558": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:5–6",
    "text": "A child who gathers in summer shows good judgment; one who sleeps through the harvest brings shame.\nBlessings rest on the head of a righteous person; the mouth of the wicked conceals violence."
  },
  "ws-13c245e1d2023ad8b4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:1–4",
    "text": "For the music director. Of David, servant of the Eternal, who spoke the words of this song to the Eternal on the day God rescued him from all his enemies and from Saul.\nHe said: I love You, Eternal, my strength.\nThe Eternal is my cliff, my fortress, my rescuer; my God is the rock where I take shelter, my shield, the horn of my deliverance, my stronghold.\nI call to the Eternal, worthy of praise, and find rescue from my enemies."
  },
  "ws-142e5e88f5beb38c78": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:21–22",
    "text": "For the upright will dwell in the land, and people of integrity will remain there.\nThe wicked will be cut off from the land, and the treacherous will be uprooted from it."
  },
  "ws-1436ca75fed80afc67": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 116:5–8",
    "text": "YHWH is gracious and just; our God is compassionate.\nYHWH protects the inexperienced; I was brought low, and God saved me.\nReturn to your rest, my nefesh, for YHWH has been good to you.\nYou rescued my life from death, my eyes from tears, and my feet from stumbling."
  },
  "ws-146ed4e3513b750aab": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:133–136",
    "text": "Steady my steps according to your promise, and let no wrongdoing rule me.\nRedeem me from human oppression, so I can keep your precepts.\nLet your face shine upon your servant and teach me your statutes.\nStreams of water pour from my eyes because people have not kept your Torah."
  },
  "ws-14ce8552f180e42e30": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:19–20",
    "text": "Those who love wrongdoing love strife; those who raise their doorway high invite ruin.\nA twisted heart finds no good; a deceptive tongue falls into trouble."
  },
  "ws-152721d5aab7cd4655": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 145:21",
    "text": "My mouth will speak YHWH's praise; may every living being bless God's holy name forever and ever."
  },
  "ws-1536b711274268d4fd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:21–22",
    "text": "Those who despise their neighbors do wrong; blessed are those who show kindness to the poor and humble.\nDon't those who plot harm lose their way? Chesed (lovingkindness) and emet (truth) belong to those who plan good."
  },
  "ws-15581191c9494238f6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 10:1–4",
    "text": "Why, Eternal One, do You stand far away, hiding in times of trouble?\nThe wicked arrogantly pursue the poor; may they be caught in the schemes they devised.\nFor the wicked boast of their own cravings; the greedy bless themselves and revile the Eternal One.\nIn arrogance the wicked refuse to seek God. 'There is no God' runs through all their schemes."
  },
  "ws-157b94d23e33c03ed9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:21–24",
    "text": "to hear the groan of the prisoner and to set free those who were condemned to die,\nso that in Zion people might tell of the Eternal's name and of the Divine's praise in Jerusalem,\nwhen peoples gather together, and kingdoms, to serve the Eternal.\nGod weakened my strength along the way and shortened my days."
  },
  "ws-1582cd05aa2b670b82": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 71:9–12",
    "text": "Do not cast me aside in old age; as my strength fails, do not abandon me.\nFor my enemies speak of me, and those who watch for my life conspire together,\nsaying, “God has abandoned this person. Pursue and seize them, for there is no one to rescue them.”\nGod, do not be far from me. My God, hurry to my help!"
  },
  "ws-159956186e488e26dd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 55:5–8",
    "text": "My heart writhes within me, and the terrors of death have fallen upon me.\nFear and trembling come over me, and horror envelops me.\nI said, “If only I had wings like a dove, I would fly away and rest.”\nLook, I would wander far away and spend the night in the wilderness. Selah."
  },
  "ws-15ab6bd9036e568677": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 71:17–20",
    "text": "God, You have taught me from my youth, and to this day I declare Your wonders.\nEven into old age and gray hairs, God, do not abandon me, until I have declared Your power to this generation, Your gevurah (might) to all who are yet to come.\nYour righteousness, God, reaches the heights. You have done great things; God, who is like You?\nYou have shown me many and bitter troubles. You will revive me again, and from the depths of the earth You will bring me up again."
  },
  "ws-1606f5c9c878cec7db": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:1–2",
    "text": "The heart of a king is a network of water channels in YHWH's hand, directed wherever the Divine desires.\nPeople see their own paths as straight, but YHWH weighs their hearts."
  },
  "ws-16429773ce76671272": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 136:17–20",
    "text": "Who struck great kings; God's chesed endures forever.\nAnd killed powerful kings; God's chesed endures forever.\nSihon, king of the Amorites; God's chesed endures forever.\nAnd Og, king of Bashan; God's chesed endures forever."
  },
  "ws-164f86112350a7ce99": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:11–12",
    "text": "When a mocker is punished, the inexperienced learn wisdom; when the wise receive instruction, they gain knowledge.\nThe righteous one considers the household of the wicked and overturns the wicked into ruin."
  },
  "ws-168b8f3bd122f5ec57": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:45–48",
    "text": "I will walk in spaciousness, for I have sought your precepts.\nI will speak of your testimonies in the presence of kings without shame.\nI will delight in your mitzvot, which I love.\nI will lift my hands toward your beloved mitzvot and meditate on your statutes."
  },
  "ws-16b69540c38fe970d9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:5–6",
    "text": "A faithful witness does not lie; a false witness breathes out lies.\nA scoffer looks for wisdom and finds none; knowledge comes readily to those with discernment."
  },
  "ws-1701f62f5fab806416": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:11–12",
    "text": "She was boisterous and defiant; her feet would not stay at home.\nSometimes outside, sometimes in the squares, she lay in wait at every corner."
  },
  "ws-1702e2e2bd56aca238": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:153–156",
    "text": "See my suffering and rescue me, for I have not forgotten your Torah.\nTake up my cause and redeem me; give me life according to your promise.\nDeliverance is far from those who do harm, for they do not seek your statutes.\nYour compassion is abundant, YHWH; give me life according to your judgments."
  },
  "ws-17a67e8e888fb0fab4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 135:21",
    "text": "Blessed is YHWH from Zion, the one who dwells in Jerusalem. Hallelu-Yah!"
  },
  "ws-17cc7a90181f80fb3a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 84:1–4",
    "text": "For the music leader, according to the Gittit. A psalm of the children of Korach.\nHow beloved are Your dwelling places, Eternal One of heavenly hosts!\nMy nefesh (living self) longs and even yearns for the courts of the Eternal; my heart and my flesh sing for joy to the living God.\nEven a bird finds a home, and a swallow a nest where she may place her young, near Your altars, Eternal One of heavenly hosts, my Sovereign and my God."
  },
  "ws-17f83af1993ecb673c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 8:1–4",
    "text": "For the leader, on the gittit (a musical term). A psalm of David.\nEternal One, our Sovereign, how majestic is Your name throughout the earth! You have set Your splendor above the heavens.\nFrom the mouths of children and nursing infants You have established strength, because of Your adversaries, to silence the enemy and the avenger.\nWhen I look at Your heavens, the work of Your fingers, the moon and stars You set in place,"
  },
  "ws-1859a966b228c98c60": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 31:5–8",
    "text": "Free me from the net they have hidden for me, for you are my stronghold.\nInto your hand I entrust my ruach (spirit). You have redeemed me, Eternal One, God of truth.\nI hate those who cling to empty illusions; I put my trust in the Eternal.\nI will celebrate and rejoice in your chesed (steadfast love), for you have seen my affliction and known the distress of my soul."
  },
  "ws-18c01c8e427328784a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 71:13–16",
    "text": "May those who oppose my life be put to shame and perish; may those who seek my harm be clothed in reproach and humiliation.\nBut I will always keep hoping, and add to all Your praise.\nMy mouth will tell of Your righteousness, of Your deliverance all day long, for I cannot count Your deeds.\nI will come with the mighty acts of Adonai, the Eternal One; I will recall Your righteousness, Yours alone."
  },
  "ws-197a7989d4af67fa18": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 88:17–19",
    "text": "Your burning anger has swept over me; Your terrors have brought me to ruin.\nThey surround me like water all day long; they close in around me together.\nYou have put loved ones and friends far from me; darkness is my closest companion."
  },
  "ws-197b7cf708112c38d5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 92:5–8",
    "text": "You have made me glad, Eternal One, through your deeds; I sing for joy at the work of your hands.\nHow great your works are, Eternal One! How deep your thoughts!\nAn ignorant person does not know this; a fool cannot understand it.\nWhen the wicked sprout like grass and all who cause harm flourish, their end is lasting destruction."
  },
  "ws-19fb9c5877d821721d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:15–16",
    "text": "She gets up while it is still night, provides food for her household and allocates portions to her young women servants.\nShe considers a field and buys it; with the fruit of her hands she plants a vineyard."
  },
  "ws-1a994472c88751e868": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:9–10",
    "text": "They are clear to those with understanding and straightforward to those who find knowledge.\nChoose my instruction over silver, and knowledge over finest gold."
  },
  "ws-1aa79ef96470a59e93": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 85:9–12",
    "text": "Let me hear what the Eternal God will speak, for God will speak shalom (peace) to God's people and faithful ones. May they not return to folly.\nSurely God's deliverance is near to those who stand in awe of God, so that kavod (glory) may dwell in our land.\nChesed (steadfast love) and emet (truth) have met; tzedek (justice) and shalom (peace) have kissed.\nTruth will sprout from the earth, and righteousness will look down from the heavens."
  },
  "ws-1aaf2931d2aada5e77": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:33–34",
    "text": "Wisdom rests in a discerning heart; even among fools she becomes known.\nTzedakah (righteousness) elevates a nation; wrongdoing brings disgrace upon peoples."
  },
  "ws-1b1436141e2a5901bd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:7–8",
    "text": "The violence of the wicked sweeps them away because they refuse to practice justice.\nThe path of a guilty person twists and turns; the actions of someone pure are straight."
  },
  "ws-1b359c986102f61c2a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 5:5–8",
    "text": "For You are a God who takes no pleasure in wrongdoing; evil cannot dwell with You.\nThe boastful cannot stand before Your eyes; You hate all who cause harm.\nYou destroy those who speak lies; the Eternal One detests bloodshed and deceit.\nAs for me, through Your abundant chesed (steadfast love) I enter Your house; in awe of You I bow toward Your holy sanctuary."
  },
  "ws-1b4a0dfafeb404b938": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 5:1–3",
    "text": "Do not rush to speak, and do not let your heart hurry to utter a word before God. For God is in the heavens and you are on the earth. So let your words be few.\nFor dreams come from many concerns, and the voice of a fool from many words.\nWhen you make a vow to God, do not delay in fulfilling it, for God takes no pleasure in fools. Fulfill what you vow."
  },
  "ws-1b4ea053c46048b5f4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 53:1–4",
    "text": "For the music leader, to the tune of Machalat. A maskil (reflective song) of David.\nThe fool says in their heart, “There is no God.” They have become corrupt, doing abominable wrong; no one does good.\nGod looks down from the heavens upon human beings to see whether anyone has understanding, anyone seeks God.\nAll have turned away; together they have become corrupt. There is no one doing good, not even one."
  },
  "ws-1b8b1ead3871bf6b75": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:29–30",
    "text": "Three have a stately stride, and four move with dignity:\nThe lion, mighty among beasts, who retreats before nothing;"
  },
  "ws-1ba5ae7b5a8f20eeac": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 17:9–12",
    "text": "From the wicked who devastate me, from enemies who surround me, intent on my life.\nThey have shut their hearts tight; their mouths speak arrogantly.\nThey have surrounded our steps; their eyes watch for a chance to bring us to the ground.\nThey are like a lion eager to tear its prey, a young lion waiting in hiding."
  },
  "ws-1bbce444db9c429ab6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:7–9",
    "text": "For oppression can drive a wise person mad, and a bribe can corrupt the heart.\nThe end of a thing is better than its beginning; a patient spirit is better than a proud one.\nDo not be quick in your spirit to get angry, for anger settles in the hearts of fools."
  },
  "ws-1bc658f3f45ec3c1c0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:7–8",
    "text": "Let them drink and forget their poverty, remembering their hardship no more.\nOpen your mouth for those who cannot speak, for the rights of all who are vulnerable to being lost."
  },
  "ws-1c6dd717983c9ed9b6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 38:5–8",
    "text": "For my wrongs have risen above my head; like a heavy load, they are more than I can bear.\nMy wounds stink and fester because of my foolishness.\nI am bent over, bowed down deeply; all day I go about mourning.\nFor my loins are filled with burning, and there is no soundness in my flesh."
  },
  "ws-1cdca346467e5f9892": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 144:5–8",
    "text": "YHWH, bend your heavens and descend; touch the mountains so that they smoke.\nFlash lightning and scatter them; send your arrows and throw them into confusion.\nReach your hands down from above; free me and rescue me from mighty waters, from the hands of foreigners\nWhose mouths utter falsehood and whose right hands swear falsely."
  },
  "ws-1d1dd0d88536fe58f2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:25",
    "text": "The righteous eat until their hunger is satisfied; the stomachs of the wicked go empty."
  },
  "ws-1d21b3f4a72ba98d58": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 100:5",
    "text": "For the Eternal is good; God's chesed (steadfast love) lasts forever, God's faithfulness through every generation."
  },
  "ws-1d668317ed9498e6f4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 29:1–4",
    "text": "A psalm of David. Give the Eternal, you heavenly beings, give the Eternal glory and strength.\nGive the Eternal the glory due the divine name; bow down before the Eternal in holy splendor.\nThe voice of the Eternal is over the waters. The God of glory thunders; the Eternal is over the vast waters.\nThe voice of the Eternal is powerful; the voice of the Eternal is majestic."
  },
  "ws-1dfea0001fc908bf91": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:5–6",
    "text": "Someone who flatters their neighbor spreads a net under their feet.\nA wrongdoer's own transgression is a trap; a righteous person sings and rejoices."
  },
  "ws-1dffce66262a2d8fde": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 34:17–20",
    "text": "The face of the Eternal is turned against those who do harm, to erase their memory from the earth.\nThey cried out, and the Eternal heard and rescued them from all their troubles.\nThe Eternal is close to the brokenhearted and saves those whose ruach (spirit) has been crushed.\nMany troubles confront the righteous, and the Eternal rescues them from every one."
  },
  "ws-1e1078e522b246c093": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 136:21–24",
    "text": "And gave their land as an inheritance; God's chesed endures forever.\nAn inheritance for Israel, God's servant; God's chesed endures forever.\nWho remembered us when we were brought low; God's chesed endures forever.\nAnd freed us from our enemies; God's chesed endures forever."
  },
  "ws-1e6e195bf343c252cf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 8:13–15",
    "text": "But it will not go well for the wicked, whose days will not be prolonged like a shadow, because they do not stand in awe of God.\nThere is a hevel (vapor, fleeting breath) that happens on earth: righteous people receive what the wicked deserve, and wicked people receive what the righteous deserve. I said that this, too, is hevel.\nSo I praised joy, because there is nothing better for people under the sun than to eat, drink, and rejoice. Joy can accompany them in their labor during the days of life God has given them under the sun."
  },
  "ws-1e86ad8ff904098e67": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:17–20",
    "text": "There the birds nest; the stork makes its home in the cypresses.\nHigh mountains are for the wild goats; the rocks are refuges for the hyraxes.\nGod made the moon for appointed times; the sun knows when to set.\nYou set darkness in place and night comes, when all the animals of the forest stir."
  },
  "ws-1f622c356155582dcc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:17–18",
    "text": "Her ways are pleasant ways, and all her paths lead to shalom (peace).\nShe is an etz chayim (tree of life) to those who grasp her; those who hold fast to her are happy."
  },
  "ws-2012cbf62b4ef9312a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 114:5–8",
    "text": "What is happening, sea, that you flee? Jordan, that you turn backward?\nMountains, that you dance like rams; hills, like young sheep?\nTremble, earth, before the Sovereign, before the God of Jacob,\nWho turns rock into a pool of water, flint into a flowing spring."
  },
  "ws-202e3bf71686a4643f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 90:13–16",
    "text": "Return, Eternal One! How long? Have compassion for those who serve you.\nSatisfy us in the morning with your chesed (steadfast love), so that we can sing and rejoice all our days.\nGive us joy for as many days as you have afflicted us, for the years we have seen hardship.\nLet your work become visible to those who serve you, and your splendor to their children."
  },
  "ws-205157fc4bcd24ac3d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:9–10",
    "text": "With their mouth, a hypocrite destroys a neighbor; through knowledge, righteous people escape.\nWhen the righteous flourish, the city rejoices; when the wicked perish, it cries out with joy."
  },
  "ws-20569628bea86e3694": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 33:5–8",
    "text": "God loves tzedakah (righteousness) and justice; the earth is filled with the Eternal's chesed (steadfast love).\nBy the word of the Eternal the heavens were made, and all their hosts by the ruach (breath) of God's mouth.\nGod gathers the waters of the sea into a heap and stores the deep waters in reservoirs.\nLet all the earth stand in awe of the Eternal; let all who inhabit the world be filled with reverence."
  },
  "ws-2061ec148f26d6f8e8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 56:13–14",
    "text": "I am bound by vows to You, God; I will offer You thanks.\nFor You have rescued my nefesh (living self) from death, my feet from stumbling, so that I may walk before God in the light of life."
  },
  "ws-2078260322d859ae11": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:11–12",
    "text": "Even a child is known by their actions, whether their conduct is pure and upright.\nThe ear that hears and the eye that sees: YHWH made them both."
  },
  "ws-2097a37e4ebb7e81e2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 86:1–4",
    "text": "A tefillah (prayer) of David. Turn Your ear to me, Eternal One, and answer me, for I am poor and needy.\nGuard my nefesh (living self), for I am faithful. Save Your servant, You who are my God, for I trust in You.\nShow me grace, Adonai (Divine Sovereign), for I call to You all day long.\nMake the life of Your servant glad, for to You, Adonai, I lift my nefesh (living self)."
  },
  "ws-209c63209f988d9fea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:9–10",
    "text": "Oil and incense gladden the heart; so does a friend's sweetness born of heartfelt counsel.\nDo not abandon your friend or your father's friend, or turn to your sibling's house on the day of disaster; a nearby neighbor is better than a distant sibling."
  },
  "ws-20c913657c0e359276": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:11–12",
    "text": "A person who loves purity of heart and speaks graciously has a king for a friend.\nYHWH's eyes safeguard knowledge, and the words of the treacherous are overturned."
  },
  "ws-20d7e2691a2da34f5d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 112:1–4",
    "text": "Hallelu-Yah! Happy is the person who lives in awe of YHWH and deeply delights in the mitzvot, God's commandments.\nTheir descendants will be strong in the land; the generation of the upright will be blessed.\nAbundance and wealth are in their home; their righteousness endures forever.\nLight rises in darkness for the upright, for those who are gracious, compassionate, and just."
  },
  "ws-20fca1faa5926e972b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 63:9–12",
    "text": "My nefesh (living self) clings to You; Your right hand sustains me.\nBut those who seek to destroy my life will go into the depths of the earth.\nThey will be given over to the sword; they will become food for jackals.\nThe king will rejoice in God, and all who swear by God will glory, for the mouths of those who speak falsehood will be stopped."
  },
  "ws-20ff86afcd35ae7f12": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:27",
    "text": "Those who practice injustice disgust the righteous; those who walk uprightly disgust the wicked."
  },
  "ws-21138dfd6f1f45e863": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:21–24",
    "text": "But you, YHWH, my Sovereign, act on my behalf for the sake of your name; rescue me, for your chesed is good.\nFor I am poor and needy, and my heart is wounded within me.\nI am fading like a lengthening shadow, shaken off like a locust.\nMy knees give way from fasting; my flesh has lost its fat."
  },
  "ws-21e823491e161b2e0e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:23–24",
    "text": "A person's pride will bring them low; a humble ruach (spirit) will uphold their honor.\nWhoever shares in a theft hates their own nefesh (life); they hear the oath and say nothing."
  },
  "ws-2218ea489300606c0d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 5:9–12",
    "text": "Eternal One, guide me in Your tzedakah (righteousness) because of those who watch for my downfall; make Your path straight before me.\nThere is no truth in their mouths; destruction fills their hearts. Their throats are open graves, and their tongues flatter.\nHold them accountable, God; let their own schemes bring them down. Cast them out for their many transgressions, for they have defied You.\nLet all who take refuge in You rejoice, singing forever; shelter them, so that those who love Your name may exult in You."
  },
  "ws-222da52a104529dd98": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:25–28",
    "text": "The Eternal repaid me according to my righteousness, according to the cleanness of my hands in God's sight.\nWith the faithful You show faithfulness; with those of integrity You act with integrity.\nWith the pure You show purity; with the crooked You deal shrewdly.\nFor You save an afflicted people and bring down proud eyes."
  },
  "ws-22b93a6762111e88a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:7–8",
    "text": "Fine speech is ill suited to a fool; how much more are false words ill suited to a noble person.\nA bribe looks like a magic charm to the one who holds it; wherever they turn, they succeed."
  },
  "ws-22cfe56e5317b0eda3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:21–22",
    "text": "Bind them continually to your heart; wear them around your neck.\nWhen you walk, they will guide you; when you lie down, they will protect you; when you wake, they will speak with you."
  },
  "ws-22dd6e24a1273f1852": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 29:5–8",
    "text": "The voice of the Eternal shatters cedars; the Eternal breaks the cedars of Lebanon.\nGod makes Lebanon leap like a calf, and Sirion like a young wild ox.\nThe voice of the Eternal carves out flames of fire.\nThe voice of the Eternal shakes the wilderness; the Eternal shakes the wilderness of Kadesh."
  },
  "ws-22f7ce69d717f528cb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:21–24",
    "text": "The Eternal rewarded me according to my righteousness, returned to me according to the cleanness of my hands.\nFor I kept the ways of the Eternal, and did not turn wickedly away from my God.\nAll God's judgments were before me; I did not turn aside from God's statutes.\nI was wholehearted with God, and guarded myself against my wrongdoing."
  },
  "ws-23660831e73ab94162": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 85:1–4",
    "text": "For the music leader. A psalm of the children of Korach.\nEternal One, You favored Your land; You restored the fortunes of Jacob.\nYou lifted the wrongdoing of Your people and covered all their sins. Selah.\nYou withdrew all Your fury and turned away from Your burning anger."
  },
  "ws-23deb81e72b6416a95": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 31:17–20",
    "text": "Let your face shine upon your servant; save me in your chesed (steadfast love).\nEternal One, do not let me be disgraced, for I have called to you. Let evildoers be disgraced and fall silent in Sheol (the realm of the dead).\nLet lying lips be silenced, lips that speak arrogantly against the righteous with pride and contempt.\nHow abundant is your goodness, which you have stored up for those who live in awe of you and shown before all humanity to those who take refuge in you."
  },
  "ws-23ee5a2c0259f548c2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 96:13",
    "text": "before the Eternal, who is coming, coming to judge the earth. God will judge the world with tzedek (justice) and the peoples with faithfulness."
  },
  "ws-23f171b45b00d78d40": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 39:9–12",
    "text": "Rescue me from all my wrongs; do not make me the object of a fool's scorn.\nI have become silent and will not open my mouth, for You have done this.\nRemove Your affliction from me; I am consumed by the blows of Your hand.\nWhen You discipline people with rebuke for wrongdoing, You dissolve what they treasure like a moth devouring cloth. Every person is hevel (vapor, fleeting breath). Selah."
  },
  "ws-241f0762a2b8984a16": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 86:17",
    "text": "Give me a sign of goodness, so those who hate me may see and be ashamed, because You, Eternal One, have helped and comforted me."
  },
  "ws-2434824efb0744c75a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 73:5–8",
    "text": "They are not burdened with human troubles or afflicted like other people.\nSo pride is their necklace, and violence covers them like a garment.\nTheir eyes bulge with abundance; the imaginings of their hearts overflow.\nThey scoff and speak maliciously of oppression; they speak from on high."
  },
  "ws-24a1e68ee02a401233": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:23–24",
    "text": "under an unloved woman who marries, and an enslaved woman who inherits her mistress's place.\nFour creatures on earth are small, yet immensely wise:"
  },
  "ws-24c24cf64d5cf3a6aa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:5–6",
    "text": "Learn discernment, you who are inexperienced; you who are foolish, acquire an understanding heart.\nListen, for I speak things of worth; my lips open to speak what is right."
  },
  "ws-24d15d9d77c550cd25": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 28:5–8",
    "text": "Because they do not understand the Eternal's deeds or the work of God's hands, God will tear them down and not rebuild them.\nBlessed is the Eternal, who has heard the sound of my pleas.\nThe Eternal is my strength and my shield. My heart trusted in God, and I was helped. My heart rejoices, and I offer thanks in song.\nThe Eternal is strength for the people and a saving refuge for the anointed one."
  },
  "ws-252ae3f735c473c574": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 21:1–4",
    "text": "For the music director. A psalm of David.\nEternal, the king rejoices in Your strength; how greatly he celebrates Your deliverance!\nYou have granted him his heart's desire and have not withheld the request on his lips. Selah.\nYou meet him with blessings of goodness; You set a crown of fine gold on his head."
  },
  "ws-252dfc38b7f43e80af": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:15–16",
    "text": "Foolishness is bound to a child's heart; the rod of discipline drives it away.\nOne who exploits the poor to increase their wealth, or gives to the rich, will end up in want."
  },
  "ws-2554cb1dab1a23653a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:15–16",
    "text": "The days of the afflicted are harsh; a glad heart has a continual feast.\nBetter a little with awe of Adonai than a vast treasure with turmoil."
  },
  "ws-258b0b08d8d37ac50d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 8:4–6",
    "text": "For the king's word has authority. Who can ask him, “What are you doing?”\nThose who keep a command will experience no harm; a wise heart knows the proper time and judgment.\nEvery purpose has its time and judgment, even though human trouble weighs heavily."
  },
  "ws-25932bf9f5a51e6771": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:21–22",
    "text": "The lips of the righteous nourish many, but fools die for lack of discernment.\nThe blessing of Adonai brings riches, and God adds no sorrow along with it."
  },
  "ws-26273ea4e55b1eeea9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:169–172",
    "text": "May my cry draw near to you, YHWH; give me understanding according to your word.\nMay my plea come before you; rescue me according to your promise.\nMay my lips pour forth praise, for you teach me your statutes.\nMay my tongue sing your promise, for all your mitzvot are just."
  },
  "ws-266f9098c9dcf3337c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:27–28",
    "text": "The sacrifice of the wicked is abhorrent, especially when it is offered with an ulterior motive.\nA false witness will perish, but a person who listens will speak words that endure."
  },
  "ws-26d409765a83ed6a7a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:19–20",
    "text": "Those who enter do not return; they do not reach the paths of life.\nSo walk the way of good people and keep to the paths of the righteous."
  },
  "ws-26ffcc569eb9ce5335": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 6:10–12",
    "text": "Whatever has been already has its name. What a human being is has been established, and no one can contend with one who is stronger.\nFor many words simply increase hevel (vapor, fleeting breath). What gain is there for humanity?\nWho knows what is good for people during life, through the few days of their fleeting lives, which pass like a shadow? Who can tell anyone what will happen after them under the sun?"
  },
  "ws-2723cf5c5e3a8d6ba7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 10:17–18",
    "text": "You have heard the longing of the oppressed, Eternal One; You steady their hearts and listen closely,\nTo do justice for the orphan and the crushed, so that earthly mortals may no longer terrorize them."
  },
  "ws-272fdac47e459af620": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:5–6",
    "text": "The righteousness of a person of integrity smooths their path; a wrongdoer falls through their own wickedness.\nThe righteousness of the upright rescues them; the treacherous are caught by their own cravings."
  },
  "ws-274c2862ced6941480": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:21–22",
    "text": "Whoever pursues tzedakah (righteousness) and chesed (faithful kindness) will find life, righteousness and honor.\nA wise person scales the city of the mighty and brings down the stronghold in which they trusted."
  },
  "ws-27664cf3dbce669107": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:3–4",
    "text": "A fool's mouth carries a rod of arrogance; wise people's lips protect them.\nWithout oxen, the feeding trough is clean; abundant crops come through the strength of an ox."
  },
  "ws-2771acf233aafc1329": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 2:1–4",
    "text": "Why are nations in turmoil, and why do peoples devise empty plans?\nThe kings of the earth take their stand, and rulers conspire together against the Eternal One and God's anointed.\nLet us break their bonds apart and throw off their ropes!\nThe One enthroned in heaven laughs; the Sovereign mocks them."
  },
  "ws-2799ea11b196910008": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 31:1–4",
    "text": "For the musical director. A psalm of David.\nIn you, Eternal One, I have found refuge; never let me be put to shame. Deliver me in your righteousness.\nTurn your ear toward me; hurry to rescue me. Be my rock of refuge, a fortress that saves me.\nFor you are my rock and my fortress; for the sake of your name, lead me and guide me."
  },
  "ws-27a2340ff87094c543": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 1:10–12",
    "text": "Someone might say, “Look, this is something new!” It already existed in times long before us.\nThose who came before are forgotten. Those yet to come will also be forgotten by the people who come after them.\nI, Kohelet, was king over Israel in Jerusalem."
  },
  "ws-27ca12964afc2898f7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 66:5–8",
    "text": "Come and see the works of God, awe-inspiring in what God does among human beings.\nGod turned the sea into dry land; they crossed the river on foot. There we rejoiced in God.\nGod rules forever through gevurah (might), watching over the nations. Let the rebellious not exalt themselves. Selah.\nBless our God, you peoples, and let the sound of God's praise be heard."
  },
  "ws-27cab5f51548857192": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:13–14",
    "text": "The lazy person says, ‘There's a lion outside! I'll be killed in the middle of the street!’\nThe mouth of unfamiliar women is a deep pit; someone under YHWH's displeasure falls into it."
  },
  "ws-27dd543e9a51cfc6eb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:41–44",
    "text": "God handed them over to the nations, and those who hated them ruled them.\nTheir enemies oppressed them, and they were subdued under their power.\nMany times God rescued them, yet they rebelled in their own schemes and sank under their wrongdoing.\nGod saw their distress upon hearing their cry."
  },
  "ws-27f9e3475e9006bc48": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 35:13–16",
    "text": "Yet when they fell ill, I wore sackcloth. I humbled my nefesh (living self) with fasting, and my prayer returned to my own heart.\nI went about mourning as I would for a friend or a brother; I bowed down in grief, as one mourning a mother.\nBut when I stumbled, they rejoiced and gathered against me; attackers I did not know gathered against me, tearing at me without ceasing.\nAmid cruel, mocking jeers, they gnashed their teeth at me."
  },
  "ws-281600118dad68bfa9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:15–16",
    "text": "Avoid it; do not travel on it. Turn away and pass by.\nFor they cannot sleep unless they have caused harm; sleep is stolen from them unless they make someone stumble."
  },
  "ws-283e727520fc3edf84": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 146:9–10",
    "text": "YHWH guards the strangers, supports the orphan and widow, and frustrates the path of the wicked.\nYHWH will reign forever, your God, Zion, from generation to generation. Hallelu-Yah!"
  },
  "ws-287ce25f9134f27129": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 143:1–4",
    "text": "A psalm of David. YHWH, hear my prayer; listen to my appeals. Answer me in your faithfulness and your justice.\nDo not enter into judgment with your servant, for no living being is righteous before you.\nAn enemy has pursued my life, crushed me to the ground, made me dwell in darkness like those long dead.\nMy ruach grows faint within me; my heart is desolate."
  },
  "ws-28f86b9dccf3c57ecf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:17–18",
    "text": "A person of chesed (lovingkindness) benefits their own soul; a cruel person damages their own flesh.\nA wrongdoer earns deceptive wages; those who sow righteousness receive a true reward."
  },
  "ws-294cb9f491f6f14370": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 11:10",
    "text": "Remove frustration from your heart and turn suffering away from your body, for childhood and the dawn of life are hevel (vapor, fleeting breath)."
  },
  "ws-2986e28bebfd8c75fd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:15–16",
    "text": "A roaring lion and a charging bear: a wicked ruler over a poor people.\nA leader who lacks understanding practices much oppression; one who hates dishonest gain will live many days."
  },
  "ws-29a25af3f0175d9e1f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:15–16",
    "text": "calling to people passing by, those walking straight along their paths:\n“Whoever is inexperienced, turn in here!” To anyone lacking discernment she says,"
  },
  "ws-29a9795f938cd0191d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 111:1–4",
    "text": "Hallelu-Yah! I will thank YHWH with my whole heart, among the upright in their circle and in the congregation.\nGreat are the deeds of YHWH, worthy of study by all who delight in them.\nSplendor and majesty mark God's work, and divine righteousness endures forever.\nGod made the wonders memorable; YHWH is gracious and compassionate."
  },
  "ws-29b9e648a2cdd01f6b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 86:5–8",
    "text": "For You, Adonai, are good and forgiving, abundant in chesed (steadfast love) toward all who call to You.\nListen, Eternal One, to my tefillah (prayer); attend to the sound of my pleas.\nOn a day of distress I call to You, for You answer me.\nThere is none like You among the gods, Adonai, and there are no deeds like Yours."
  },
  "ws-29d11e51cff51d71ca": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 120:1–4",
    "text": "A song of ascents. In my distress I called to YHWH, and God answered me.\nYHWH, rescue my nefesh, my life, from lying lips and a deceitful tongue.\nWhat will you receive, deceitful tongue? What more will be given to you?\nA warrior’s sharpened arrows, with glowing coals of broomwood."
  },
  "ws-29ea3860c29bfba831": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 36:5–8",
    "text": "They plot harm on their beds, set themselves on a path that is no good, and do not reject evil.\nEternal One, Your chesed (steadfast love) reaches the heavens, Your emunah (faithfulness) the clouds.\nYour righteousness is like the mighty mountains; Your justice is like the great deep. You save human beings and animals, Eternal One.\nHow precious is Your chesed (steadfast love), God! Human beings take refuge in the shelter of Your wings."
  },
  "ws-29f9fad68eefcabea2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 41:13–14",
    "text": "You have upheld me in my integrity and set me before You forever.\nBlessed is the Eternal, the God of Israel, from eternity to eternity. Amen and amen."
  },
  "ws-2a34d5e3dc680a5920": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:3–4",
    "text": "The heavens for height, the earth for depth, and the heart of a ruler are beyond investigation.\nRemove the impurities from silver, and the silversmith can make a vessel."
  },
  "ws-2b537fd46391ec8491": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:29",
    "text": "The children of Your servants will dwell securely, and their descendants will be established in Your presence."
  },
  "ws-2b86707a8366ecd7f6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 124:1–4",
    "text": "A song of ascents, of David. If YHWH had not been on our side, let Israel say,\nIf YHWH had not been on our side when people rose against us,\nThey would have swallowed us alive when their anger flared against us.\nThe waters would have swept us away; the torrent would have passed over our lives."
  },
  "ws-2c212959d45abfbbe7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:21–22",
    "text": "My child, hold the Divine and the king in awe; do not join those who rebel against them.\nTheir ruin may rise suddenly; who can know the disaster that both can bring?"
  },
  "ws-2c6592b2550b6c6666": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 74:5–8",
    "text": "They seemed like people swinging axes above their heads in the thicket of a forest.\nAnd now they smash all the carved work with hatchets and hammers.\nThey set Your sanctuary on fire; they profaned the dwelling of Your name, bringing it to the ground.\nThey said in their hearts, “Let us destroy them altogether.” They burned all the meeting places of God in the land."
  },
  "ws-2c85b9b36352acc67e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:17–20",
    "text": "The earth opened and swallowed Dathan, covering Abiram's assembly.\nFire burned among their company; flames consumed those who did wrong.\nThey made a calf at Horeb and bowed to a cast image.\nThey traded their glory for the likeness of an ox eating grass."
  },
  "ws-2cd10f41dbe237657a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 5:16–18",
    "text": "All their days they eat in darkness, with much frustration, sickness, and anger.\nHere is what I have seen to be good and fitting: to eat, drink, and experience goodness in all the work one does under the sun during the few days of life God has given. This is one's share.\nWhen God gives people wealth and possessions, along with the ability to enjoy them, receive their share, and rejoice in their work, that is a gift from God."
  },
  "ws-2d26487b20bedf078c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 30:5–8",
    "text": "Sing to the Eternal, you faithful ones, and give thanks at the remembrance of God's holiness.\nDivine anger lasts a moment; divine favor lasts a lifetime. Weeping may stay through the evening, but morning brings a cry of joy.\nIn my ease I said, I will never be shaken.\nEternal One, by your favor you made my mountain stand firm. When you hid your face, I was terrified."
  },
  "ws-2d53b814625ecba9dd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 1:7–9",
    "text": "All the streams flow into the sea, yet the sea never fills. Back to the place where the streams go, they return to flow again.\nAll things are wearisome; no one can put it all into words. The eye is never satisfied with seeing, and the ear never filled with hearing.\nWhat has been will be again, and what has been done will be done again. There is nothing new under the sun."
  },
  "ws-2d5ea6ca52c253a6ca": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:1–3",
    "text": "A good name is better than fine oil, and the day of death better than the day of birth.\nBetter to go to a house of mourning than to a house of feasting, for death is the end of every human being. Let the living take it to heart.\nSorrow is better than laughter, for a sad face can make the heart better."
  },
  "ws-2d5f394c6a5e0c8eab": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:16–18",
    "text": "I also saw under the sun that in the place of judgment there was wickedness, and in the place of tzedek (justice) there was wickedness.\nI said to myself, “God will judge the righteous and the wicked, because there is a time for every purpose and every deed.”\nI said to myself concerning human beings, “God puts them to the test so that they may see for themselves that they, too, are animals.”"
  },
  "ws-2d646828a95b2541bc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 52:1–4",
    "text": "For the music leader. A maskil (reflective song) of David,\nwhen Doeg the Edomite went and told Saul, saying, “David has gone to the house of Ahimelech.”\nWhy do you boast of evil, mighty one? God's chesed (steadfast love) endures all day.\nYour tongue devises destruction, like a sharpened razor, working deceit."
  },
  "ws-2da31f713d1d1da8d3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:15–16",
    "text": "The lazy person buries their hand in the dish and is too weary to bring it back to their mouth.\nThe lazy person considers themselves wiser than seven people who answer thoughtfully."
  },
  "ws-2dcf01b9aa296781bd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 150:5–6",
    "text": "Praise God with resounding cymbals; praise God with crashing cymbals.\nLet every neshamah, every breathing soul, praise Yah. Hallelu-Yah!"
  },
  "ws-2e2b2c24c8c7218d79": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 11:5–7",
    "text": "The Eternal One examines the righteous, but detests the wicked and those who love violence.\nGod rains snares upon the wicked; fire, sulfur and a scorching wind are their allotted cup.\nFor the Eternal One is righteous and loves righteous deeds; the upright will behold the divine face."
  },
  "ws-2e5494a33ebe53b268": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:33–36",
    "text": "The Eternal will not abandon the righteous into their hands or let them be condemned when they are judged.\nHope in the Eternal and keep God's way, and God will lift you up to inherit the land. You will see the wicked cut off.\nI saw a wicked, ruthless person spreading out like a flourishing native tree.\nThen they passed away and were gone; I looked for them and could not find them."
  },
  "ws-2ecc2b2ac0b71f5202": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 80:1–4",
    "text": "For the music leader, to the tune of Lilies. A testimony, a psalm of Asaph.\nShepherd of Israel, listen! You who guide Joseph like a flock, who sit enthroned among the cherubim, shine forth!\nBefore Ephraim, Benjamin, and Manasseh, awaken Your gevurah (might) and come to save us.\nGod, restore us; let Your face shine upon us, and we will be saved."
  },
  "ws-2ecc36f3c760f5cc63": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:13–14",
    "text": "Yirat Adonai (awe of the Divine) means hating evil. I hate pride and arrogance, harmful paths, and deceitful speech.\nCounsel and sound judgment belong to me; I am Understanding; strength is mine."
  },
  "ws-2ee886964475f6d226": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:9–12",
    "text": "All day my enemies taunt me; those who mock me use my name as a curse.\nFor I have eaten ashes like bread and mixed my drink with tears,\nbecause of Your fury and anger: You lifted me up and threw me aside.\nMy days are like a lengthening shadow, and I wither like grass."
  },
  "ws-2f079e8a89d0042279": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:1–2",
    "text": "My child, do not forget my Torah (teaching); let your heart guard my instructions.\nFor they will add length of days, years of life and shalom (well-being) to you."
  },
  "ws-2f4317d816ad5fff4a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:93–96",
    "text": "I will never forget your precepts, for through them you gave me life.\nI belong to you; rescue me, for I have sought your precepts.\nThe wicked lie in wait to destroy me; I contemplate your testimonies.\nI have seen a limit to every perfection; your mitzvah is vast beyond measure."
  },
  "ws-2f64467d8afc749ee1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:19–21",
    "text": "For the fate of human beings and the fate of animals is one and the same: as one dies, so does the other. They all share one ruach (breath, wind, spirit). Human beings have no advantage over animals, for everything is hevel (vapor, fleeting breath).\nAll go to the same place. All came from the dust, and all return to the dust.\nWho knows whether the ruach of human beings rises upward and the ruach of animals descends into the earth?"
  },
  "ws-2f78689323e68f3f61": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:149–152",
    "text": "Hear my voice in keeping with your chesed; YHWH, give me life according to your judgment.\nThose who pursue wicked schemes draw near; they are far from your Torah.\nYou are near, YHWH, and all your mitzvot are truth.\nLong ago I learned from your testimonies that you established them forever."
  },
  "ws-2f83cb954da74a9343": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 6:1–4",
    "text": "For the leader, with stringed instruments, on the sheminit (a musical term). A psalm of David.\nEternal One, do not rebuke me in anger or discipline me in fury.\nBe gracious to me, Eternal One, for I am wasting away. Heal me, Eternal One, for my bones tremble.\nMy nefesh (innermost self) is deeply shaken. And You, Eternal One, how long?"
  },
  "ws-2f98e76d0d58b83129": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:11–12",
    "text": "The house of the wicked is destroyed; the tent of the upright flourishes.\nA path may seem right to someone, yet in the end it leads toward death."
  },
  "ws-2f9a0041a19c932413": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 8:9–10",
    "text": "The birds of the skies and fish of the sea, whatever travels the ocean's paths.\nEternal One, our Sovereign, how majestic is Your name throughout the earth!"
  },
  "ws-2fd94922357311d0c8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:33–36",
    "text": "So God brought their days to an end in hevel (fleeting breath) and their years in terror.\nWhen God struck them down, they sought God; they turned back and earnestly sought the Divine.\nThey remembered that God was their rock, and God Most High their redeemer.\nYet they flattered God with their mouths and lied with their tongues."
  },
  "ws-30e1206b00f5e59ef7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:9–10",
    "text": "How long will you lie there, you who are idle? When will you rise from your sleep?\nA little sleep, a little dozing, a little folding of hands to rest,"
  },
  "ws-3113436a88abaa9ed5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:13–14",
    "text": "The coolness of snow on harvest day: a faithful messenger refreshes the spirit of those who sent them.\nClouds and wind without rain: someone who boasts of a gift they never give."
  },
  "ws-31500dc160a45f3f8c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 115:1–4",
    "text": "No glory to us, YHWH, none to us; give honor to your name for your chesed, steadfast love, and your faithfulness.\nWhy should the nations say, “Where is their God?”\nOur God is in the heavens and acts according to divine desire.\nTheir idols are silver and gold, made by human hands."
  },
  "ws-31f00869be6315f7a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:17–18",
    "text": "who leaves the companion of her youth and forgets the covenant of her God.\nFor her house slopes down toward death and her paths toward the shades of the dead."
  },
  "ws-3202522b63a332174a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:5–6",
    "text": "The righteous hate lies; wrongdoers bring disgrace and shame.\nTzedakah (righteousness) guards those whose way is honest; wrongdoing overturns the sinner."
  },
  "ws-327b4508f13973939f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:29–30",
    "text": "Adonai is far from the wicked and hears the prayers of the righteous.\nBright eyes gladden the heart; good news nourishes the bones."
  },
  "ws-329156db3b7cb4666b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:19–20",
    "text": "My husband is away; he has gone on a long journey.\nHe took a pouch of money with him and will come home at the full moon.”"
  },
  "ws-32c132260d7b97cb6c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:11–12",
    "text": "“Through me your days will increase and years will be added to your life.\nIf you become wise, the benefit is yours; if you mock, you alone will bear the cost.”"
  },
  "ws-330b42ae9933b9a944": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:1–2",
    "text": "Wisdom has built her house; she has carved out its seven pillars.\nShe has prepared her feast, mixed her wine, and set her table."
  },
  "ws-33526e30a736ff7bd4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:31",
    "text": "A horse is prepared for the day of battle, but deliverance belongs to YHWH."
  },
  "ws-336594dd6231688ff4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:61–64",
    "text": "God gave divine strength into captivity and divine splendor into the hand of an adversary.\nGod gave the people over to the sword and grew angry with the inheritance.\nFire consumed their young men, and their young women heard no wedding songs.\nTheir priests fell by the sword, and their widows could not weep."
  },
  "ws-33966e823c23e20469": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 81:17",
    "text": "I would feed them with the finest wheat; with honey from the rock I would satisfy you."
  },
  "ws-34193f78a7cc77ef9c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:27–28",
    "text": "The neshamah (breath of life) of a human being is YHWH's lamp, searching the innermost chambers of the body.\nChesed (faithful kindness) and truth preserve a king; through chesed his throne is sustained."
  },
  "ws-34283b06cea18608b0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:41–44",
    "text": "You have torn down all his walls and reduced his fortresses to ruins.\nEveryone who passes by has plundered him; he has become a disgrace to his neighbors.\nYou have raised the right hand of his adversaries; You have made all his enemies rejoice.\nYou have turned back the edge of his sword and have not sustained him in battle."
  },
  "ws-343e4e33c8a2b27899": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:9–10",
    "text": "Better to live on a corner of the roof than to share a house with a quarrelsome wife.\nA wicked person's nefesh (living self) craves evil; even a neighbor finds no favor in their eyes."
  },
  "ws-3473c577bd5dbc854f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:3–4",
    "text": "I have not learned chokhmah (wisdom), nor do I know the knowledge of the holy.\nWho has gone up to heaven and come down? Who has gathered the wind in both hands? Who has wrapped the waters in a garment? Who has established all the ends of the earth? What is that one's name, and what is the name of that one's son, if you know?"
  },
  "ws-34ad9413a83d684710": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:85–88",
    "text": "The arrogant have dug pits for me, contrary to your Torah.\nAll your mitzvot are faithful; they persecute me falsely. Help me!\nThey nearly wiped me from the earth, yet I did not abandon your precepts.\nGive me life through your chesed, so I may keep the testimony spoken by you."
  },
  "ws-34fc3119cef4823c90": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 1:13–15",
    "text": "I devoted myself to seeking and exploring with wisdom everything done beneath the heavens. It is a bitter task that God has given human beings to struggle with.\nI saw all the deeds done under the sun. Everything is hevel (vapor, fleeting breath), a pursuit of the wind.\nWhat is bent cannot be straightened, and what is missing cannot be counted."
  },
  "ws-35429ae9dcc62e27e6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:4–6",
    "text": "The hearts of the wise are in the house of mourning, while the hearts of fools are in the house of celebration.\nBetter to listen to a wise person's rebuke than to listen to the song of fools.\nLike the crackling of thorns beneath a pot is the laughter of a fool. This, too, is hevel (vapor, fleeting breath)."
  },
  "ws-3544569f288f5dbaf4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 95:5–8",
    "text": "The sea belongs to God, who made it; God's hands formed the dry land.\nCome, let us bow and bend low, let us kneel before the Eternal who made us.\nFor the Eternal is our God, and we are the people of God's pasture, the flock under God's care. Today, if only you would listen to God's voice!\n“Do not harden your hearts as at Meribah, as on the day of Massah in the wilderness,"
  },
  "ws-3598fd4cb5ce4339cc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 103:21–22",
    "text": "Bless the Eternal, all God's hosts, servants carrying out God's will.\nBless the Eternal, all God's creations, in every place of God's dominion. Bless the Eternal, my soul!"
  },
  "ws-361fde3c610a211042": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 79:9–12",
    "text": "Help us, God of our deliverance, for the sake of the kavod (glory) of Your name. Rescue us and forgive our sins for Your name's sake.\nWhy should the nations say, “Where is their God?” Let the nations see, before our eyes, justice for the shed blood of Your servants.\nLet the groaning of prisoners come before You; by the greatness of Your arm preserve those condemned to die.\nReturn to our neighbors sevenfold the insults with which they have insulted You, Adonai (Divine Sovereign)."
  },
  "ws-3643d588a5975b93fa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:9–10",
    "text": "Discuss your dispute directly with your neighbor; do not reveal another person's confidence.\nOtherwise, someone who hears may disgrace you, and your bad reputation may never go away."
  },
  "ws-36c02eba8a9329e70e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:17–18",
    "text": "Let them be yours alone, not shared with strangers.\nMay your fountain be blessed; rejoice with the wife of your youth."
  },
  "ws-36e5584bb9e82ba673": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:25–26",
    "text": "Those who set matters right will find delight, and a good blessing will come upon them.\nAn honest answer is a kiss on the lips."
  },
  "ws-36f4958edbb5911802": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 94:9–12",
    "text": "Will the One who planted the ear not hear? Will the One who formed the eye not see?\nWill the One who instructs nations not correct them, the One who teaches human beings knowledge?\nThe Eternal knows the thoughts of mortals, that they are hevel (vapor, fleeting breath).\nHappy is the person you instruct, Yah, the one you teach from your Torah (teaching),"
  },
  "ws-3708ba1a684310ce6d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 66:1–4",
    "text": "For the music leader. A song, a psalm. Shout for joy to God, all the earth!\nSing the kavod (glory) of God's name; make God's praise glorious.\nSay to God, “How awe-inspiring are Your works! Through the greatness of Your strength, Your enemies come cringing before You.”\nAll the earth bows before You and sings to You; they sing Your name. Selah."
  },
  "ws-3726c5087c5054edae": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 19:13–15",
    "text": "Who can recognize their own errors? Clear me of hidden faults.\nKeep Your servant back from willful wrongdoing; let it not rule over me. Then I will be whole and free of great transgression.\nMay the words of my mouth and the meditation of my heart be acceptable before You, Eternal, my rock and my redeemer."
  },
  "ws-379afe01b87aa260f3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 143:9–12",
    "text": "Save me from my enemies, YHWH; with you I seek shelter.\nTeach me to do your will, for you are my God; may your good ruach, your spirit, guide me across level ground.\nFor the sake of your name, YHWH, renew my life; in your righteousness bring my soul out of distress.\nIn your chesed, put an end to my enemies and destroy all who oppress my life, for I am your servant."
  },
  "ws-383e93851fcfd0f33f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 12:1–3",
    "text": "Remember your Creator in the days of your youth, before the difficult days come and the years arrive when you say, “I find no pleasure in them.”\nBefore the sun and the light, the moon and the stars, grow dark, and the clouds return after the rain.\nOn the day when the guards of the house tremble, the strong people stoop, the grinders stop because they are few, and those looking through the windows grow dim."
  },
  "ws-3845ed54a90d746082": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:9–10",
    "text": "A person with a generous eye will be blessed because they share their bread with the poor.\nSend the mocker away, and strife will leave; disputes and disgrace will cease."
  },
  "ws-388ba2fd24876d01a2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:29–30",
    "text": "Do not scheme to harm a neighbor who lives securely beside you.\nDo not quarrel with anyone without cause if they have done you no harm."
  },
  "ws-38c0e9fefccfcdbde5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 48:1–4",
    "text": "A song, a psalm of the children of Korach.\nGreat is the Eternal and greatly praised, in the city of our God, upon the holy mountain.\nBeautiful in elevation, the joy of all the earth, is Mount Zion, in the far reaches of the north, the city of the great Sovereign.\nWithin her palaces, God is known as a stronghold."
  },
  "ws-38ce6cbbf031530331": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 142:1–4",
    "text": "A contemplative psalm of David, when he was in the cave; a prayer.\nI cry aloud to YHWH; aloud I plead with YHWH for grace.\nI pour out my complaint before God; I tell God of my distress.\nWhen my ruach, my spirit, grows faint within me, you know my path; along the path I walk they have hidden a trap for me."
  },
  "ws-39891d9144bddc1ee1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:13–14",
    "text": "A gossip goes about revealing secrets; someone trustworthy in spirit keeps a confidence.\nWithout wise direction, a people falls; deliverance comes through many counselors."
  },
  "ws-39b539289968b12cfc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 147:17–20",
    "text": "God throws down ice like crumbs; who can stand before such cold?\nGod sends a word and melts them, sends the wind blowing and the waters flow.\nGod declares God's words to Jacob, statutes and judgments to Israel.\nGod has not done so for another nation; they do not know these ordinances. Hallelu-Yah!"
  },
  "ws-39ea3eccf9070dd2fe": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 39:5–8",
    "text": "Let me know, Eternal One, my end and the measure of my days. Let me know how fleeting I am.\nLook, You have made my days a few handbreadths; my lifetime is nothing before You. Everyone, even when standing firm, is only hevel (vapor, fleeting breath). Selah.\nPeople walk about as a shadow; their turmoil is hevel (vapor, fleeting breath). They accumulate possessions without knowing who will gather them.\nAnd now, what do I wait for, Adonai (Divine Sovereign)? My hope is in You."
  },
  "ws-3a2f1fc54920ad21e7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:3–4",
    "text": "Those who guard their speech protect their nefesh (life); those who open their lips carelessly court ruin.\nA lazy person's appetite craves and gains nothing; diligent people are well satisfied."
  },
  "ws-3a3e86dd3e58ba2a90": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 54:5–8",
    "text": "For strangers have risen against me and ruthless people seek my life; they have not set God before them. Selah.\nLook, God is my helper; Adonai (Divine Sovereign) is among those who sustain my life.\nMay the harm return to my adversaries; in Your faithfulness put an end to them.\nI will offer You a freewill sacrifice; I will thank Your name, Eternal One, for it is good."
  },
  "ws-3a91ca4c76eb6a6d8e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 92:9–12",
    "text": "But you, Eternal One, are exalted forever.\nLook, your enemies, Eternal One, your enemies will perish; all who cause harm will scatter.\nYou have raised my horn like a wild ox’s; I have been anointed with fresh oil.\nMy eye has seen what became of those who watched me; my ears have heard what happened to those who rose against me with evil intent."
  },
  "ws-3a9e87ac1c8e794a73": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:31–32",
    "text": "Do not gaze at wine when it reddens and sparkles in the cup, gliding down smoothly.\nIn the end it bites like a snake and stings like a viper."
  },
  "ws-3aac690f87ed1c15ac": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 34:21–23",
    "text": "God guards all their bones; not one is broken.\nEvil will bring the wicked to death, and those who hate the righteous will bear their guilt.\nThe Eternal redeems the lives of God's servants; none who take refuge in God will be condemned."
  },
  "ws-3ac1a8f83e298672b3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:5–6",
    "text": "Trust in Adonai with your whole heart; do not rely only on your own understanding.\nKnow God in all your ways, and God will straighten your paths."
  },
  "ws-3ae2f5c3c0a0e1e869": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:15–16",
    "text": "Acquitting the wicked and condemning the innocent are both abhorrent to Adonai.\nWhy does a fool have money to buy wisdom when they lack a discerning heart?"
  },
  "ws-3af900fe0069d8e8ac": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:17–20",
    "text": "For the Eternal has rebuilt Zion and has appeared in kavod (glory).\nGod turned toward the prayer of the destitute and did not dismiss their prayer.\nMay this be written for a later generation, and a people yet to be created will praise Yah.\nFor the Eternal looked down from the heights of holiness, gazing from the heavens to the earth,"
  },
  "ws-3b0b9348e9f390bfe3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 147:1–4",
    "text": "Hallelu-Yah! How good it is to make music to our God; praise is pleasant and beautiful.\nYHWH rebuilds Jerusalem and gathers Israel’s scattered people.\nGod heals the brokenhearted and binds their wounds.\nGod counts the stars, calling each of them by name."
  },
  "ws-3b2dce6afa3124dd1b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 122:5–8",
    "text": "There stand the seats of justice, the thrones of David’s house.\nAsk for the shalom of Jerusalem; may those who love you live in security.\nMay peace be within your ramparts, tranquility within your palaces.\nFor the sake of my kin and friends, let me say: “Peace within you.”"
  },
  "ws-3b32179926cf311d7c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:1–4",
    "text": "Give thanks to YHWH, for God is good; God's chesed, steadfast love, endures forever.\nLet Israel say: God's steadfast love endures forever.\nLet the house of Aaron say: God's steadfast love endures forever.\nLet those who live in awe of YHWH say: God's steadfast love endures forever."
  },
  "ws-3b51971c778ae56ba4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:33–36",
    "text": "God girds me with strength and makes my path whole.\nGod makes my feet like those of deer and sets me on my heights.\nGod trains my hands for battle, so my arms can bend a bronze bow.\nYou give me the shield of Your deliverance; Your right hand supports me, and Your gentleness makes me great."
  },
  "ws-3bbce536f759a3af43": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 88:1–4",
    "text": "A song, a psalm of the children of Korach. For the music leader, according to Machalat Le'anot. A maskil (reflective song) of Heman the Ezrahite.\nEternal One, God of my deliverance, I cry out by day and at night in Your presence.\nLet my tefillah (prayer) come before You; turn Your ear toward my cry.\nFor my nefesh (living self) is full of troubles, and my life has reached Sheol (realm of the dead)."
  },
  "ws-3c075fa8e452470e0e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:13–14",
    "text": "A generation whose eyes are so lofty, whose eyelids are lifted high.\nA generation whose teeth are swords and whose jaws are knives, devouring the poor from the earth and the needy from among humanity."
  },
  "ws-3c31a2d6844b06c5ee": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 90:1–4",
    "text": "A prayer of Moses, a man of God. Adonai, you have been our dwelling place through every generation.\nBefore the mountains were born, before you brought forth the earth and its world, from eternity to eternity you are God.\nYou return mortals to dust, saying, “Return, human beings.”\nA thousand years in your eyes are like yesterday when it passes, like a watch in the night."
  },
  "ws-3c4e3bb36d2d29a85b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 10:10–12",
    "text": "If an iron blade is blunt and its edge has not been sharpened, much more strength is needed. The advantage of wisdom lies in working skillfully.\nIf the snake bites before it is charmed, there is no advantage to the snake charmer.\nThe words of the wise bring grace; the lips of fools consume them."
  },
  "ws-3cdba168111853235b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 64:5–8",
    "text": "to shoot from hiding at an innocent person; they shoot suddenly and without fear.\nThey encourage one another in their evil plans and discuss setting hidden traps. They say, “Who will see them?”\nThey search out injustices, saying, “We have devised a perfect scheme!” The depths of the human mind and heart are profound.\nBut God shoots an arrow at them; suddenly they are wounded."
  },
  "ws-3d20681a6c228707d6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 60:5–8",
    "text": "You have made Your people see difficult things; You have given us wine that makes us stagger.\nYou gave those who stand in awe of You a banner to rally around for the sake of truth (the Hebrew is uncertain). Selah.\nSo that Your beloved ones may be rescued, save with Your right hand and answer me.\nGod has spoken in holiness: I will rejoice, divide Shechem, and measure out the Valley of Sukkot."
  },
  "ws-3d31b5dd6f5a6bfcce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:1–4",
    "text": "For the music leader, to the tune of Lilies. Of David.\nSave me, God, for the waters have reached my throat.\nI have sunk into deep mud with no foothold; I have entered deep waters and the current has swept over me.\nI am exhausted from calling out; my throat is parched, my eyes fail as I wait for my God."
  },
  "ws-3d49c32de0f64a0973": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 141:5–8",
    "text": "Let a righteous person strike me in chesed, lovingkindness, and correct me; my head will not refuse such anointing oil, for my prayer still stands against their evil deeds.\nWhen their judges are cast down from the cliff, they will hear my words, for they are pleasant.\nOur bones are scattered at the mouth of Sheol, like earth broken open by a plow.\nMy eyes are turned toward you, YHWH Adonai; in you I take refuge. Do not pour out my life."
  },
  "ws-3d7746efbc7db8c29e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:13–14",
    "text": "She took hold of him and kissed him; with a brazen expression she said,\n“I owed offerings of well-being, and today I fulfilled my vows."
  },
  "ws-3e56daaf72a373e81d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:3–4",
    "text": "Do not give your strength to women, or your ways to those who destroy kings.\nIt is not for kings, Lemuel, not for kings to drink wine, or for rulers to ask for strong drink."
  },
  "ws-3e9fc7ec5f90e1e5e0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:21–24",
    "text": "Our God is a God of deliverances; to the Eternal, Adonai, belong the ways of escape from death.\nYet God will crush the heads of the enemies, the hairy crowns of those who persist in their guilt.\nAdonai (Divine Sovereign) says: I will bring them back from Bashan; I will bring them back from the depths of the sea.\nSo that your foot may plunge into blood, and the tongues of your dogs may have their share from the enemies."
  },
  "ws-3ec7377864de199ab4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:19–20",
    "text": "Do not become agitated by evildoers or envy those who do wrong.\nThere is no future for those who do evil; their lamps will go out."
  },
  "ws-3ee69cb509ac1cac87": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:7–8",
    "text": "It is better to be invited to come up than to be humiliated in front of a noble whom you have seen.\nDo not rush out to argue a case; what will you do in the end if your neighbor humiliates you?"
  },
  "ws-3f5938898d97555999": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:27–28",
    "text": "Locusts have no king, yet they all go out in ordered ranks.\nYou can catch a lizard with your hands, yet it lives in royal palaces."
  },
  "ws-3f603d06d2264f56a9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 126:5–6",
    "text": "Those who sow in tears will harvest with joyful song.\nSomeone goes out weeping, carrying the seed to sow, and returns singing, carrying the gathered sheaves."
  },
  "ws-3f712e19f520707636": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:1–4",
    "text": "Hallelu-Yah! Give thanks to YHWH, for God is good; God's chesed, steadfast love, endures forever.\nWho can describe YHWH's acts of strength or voice all God's praise?\nHappy are those who uphold justice, who practice tzedakah, righteousness, at all times.\nRemember me, YHWH, when you show favor to your people; come to me with your deliverance."
  },
  "ws-3f7fa4840129bd20da": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 11:4–6",
    "text": "Those who watch the wind will never sow; those who gaze at the clouds will never reap.\nJust as you do not know the path of the ruach (breath, wind, spirit), or how bones form in a pregnant womb, you cannot know the work of God, who makes everything.\nSow your seed in the morning, and in the evening do not let your hands rest. You do not know which will succeed, this one or that one, or whether both alike will be good."
  },
  "ws-3fc43e3aa6a4a7de88": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:11–12",
    "text": "An evildoer seeks only rebellion; a cruel messenger will be sent against them.\nBetter to encounter a bear deprived of her cubs than a fool caught up in foolishness."
  },
  "ws-40238d7d1a6c059436": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:5–6",
    "text": "Mocking a poor person insults their Maker; those who rejoice in disaster will not go unpunished.\nGrandchildren are the crown of elders; parents are the glory of their children."
  },
  "ws-407c4dd007253f1fff": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 35:25–28",
    "text": "Do not let them say to themselves, “Aha, just what we wanted!” Do not let them say, “We have swallowed this person up.”\nMay all who rejoice in my harm be disgraced together; may those who exalt themselves over me be clothed in shame and humiliation.\nMay those who desire justice for me shout for joy and rejoice. May they always say, “Great is the Eternal, who desires shalom (well-being) for God's servant.”\nMy tongue will speak of Your righteousness, Your praise all day long."
  },
  "ws-408329c10d6a37ff8e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 70:5–6",
    "text": "May all who seek You rejoice and be glad in You. May those who love Your deliverance always say, “Great is God!”\nI am poor and needy. God, hurry to me! You are my help and my rescuer. Eternal One, do not delay."
  },
  "ws-40bca54ce79e2f8953": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:9–10",
    "text": "Foolish schemes are wrongdoing, and people detest a scoffer.\nIf you lose heart in a time of trouble, your strength is limited."
  },
  "ws-40ea382e8acfd5b47e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 73:21–24",
    "text": "When my heart grew bitter and I was pierced within,\nI was ignorant and did not understand; I was like an animal before You.\nYet I am always with You; You have taken hold of my right hand.\nYou guide me with Your counsel, and afterward You will take me into kavod (glory)."
  },
  "ws-41084600bb2e1ccc2b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 65:5–8",
    "text": "Happy are those You choose and bring near to dwell in Your courts. May we be satisfied with the goodness of Your house, the holiness of Your sanctuary.\nWith awe-inspiring acts of tzedek (righteousness), You answer us, God of our deliverance, the hope of all the ends of the earth and the distant seas.\nYou establish the mountains with Your strength, girded with gevurah (might).\nYou quiet the roar of the seas, the roar of their waves, and the tumult of the peoples."
  },
  "ws-410da9556b73bfe5ac": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 136:25–26",
    "text": "Who gives food to all living beings; God's chesed endures forever.\nGive thanks to the God of heaven; God's chesed endures forever."
  },
  "ws-4113b10253d1e66138": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 25:9–12",
    "text": "God guides the humble in justice and teaches the humble the divine way.\nAll the Eternal's paths are chesed (steadfast love) and truth for those who keep the covenant and its testimonies.\nFor the sake of your name, Eternal One, forgive my wrongdoing, for it is great.\nWhoever lives in awe of the Eternal will be shown the path to choose."
  },
  "ws-4134fe56d3f02fa6ee": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 4:10–12",
    "text": "If they fall, one can lift the other up. Pity the person who falls alone, with no one to help them up.\nIf two lie together, they can keep warm. How can one alone stay warm?\nIf someone overpowers the one who is alone, two can stand against the attacker. A cord woven of three strands is not quickly broken."
  },
  "ws-4145f54b7801868eda": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:5–6",
    "text": "“Come, eat my bread and drink the wine I have mixed.\nLeave naïveté behind and live; set out along the way of understanding.”"
  },
  "ws-4152b5bb975733eb3c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:9–12",
    "text": "'Let him place his trust in the Eternal. Let God rescue him, since God delights in him.'\nYet You brought me out of the womb, made me feel secure at my mother's breast.\nFrom birth I was cast upon You; from my mother's womb You have been my God.\nDo not be far from me, for distress is near and there is no one to help."
  },
  "ws-416314b0a1f7be0af4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:7–8",
    "text": "To correct a mocker is to invite humiliation; to rebuke a wrongdoer is to invite abuse.\nDo not rebuke a mocker, who may hate you for it. Correct a wise person, who will love you for it."
  },
  "ws-4209e9e554fbb63cc2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:1–4",
    "text": "Happy are those whose path is whole, who walk in the Torah, the teaching of YHWH.\nHappy are those who safeguard God's testimonies and seek God with their whole heart.\nThey do no injustice; they walk in God's ways.\nYou have instructed us to keep your precepts diligently."
  },
  "ws-423caf963df387f380": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:19–20",
    "text": "Evildoers bow before the good; the wicked at the gates of the righteous.\nEven their neighbors shun the poor, while the rich have many friends."
  },
  "ws-423e70fbf8fe9f6886": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:45",
    "text": "So that they would keep God's statutes and safeguard God's teachings. Hallelu-Yah!"
  },
  "ws-4280b1d6ebe75b8558": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 115:9–12",
    "text": "Israel, trust in YHWH; God is their help and their shield.\nHouse of Aaron, trust in YHWH; God is their help and their shield.\nYou who live in awe of YHWH, trust in YHWH; God is your help and shield.\nYHWH remembers us and will bless us; God will bless the house of Israel and the house of Aaron."
  },
  "ws-42a9c42854f3e26f5f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 65:13–14",
    "text": "The pastures of the wilderness overflow, and the hills wrap themselves in joy.\nThe meadows are clothed with flocks, the valleys covered with grain. They shout for joy and sing."
  },
  "ws-42e0f340507bd88ece": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 148:13–14",
    "text": "Let them praise YHWH's name, for God's name alone is exalted; God's splendor is above earth and heaven.\nGod has lifted up the horn of strength for God's people, a praise for all the faithful, for the people of Israel, a people close to God. Hallelu-Yah!"
  },
  "ws-42fb6f210e8f633a28": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 14:5–7",
    "text": "There they tremble in fear, for God is with the generation of the righteous.\nYou would shame the hopes of the poor, yet the Eternal One is their refuge.\nMay Israel's deliverance come from Zion! When the Eternal One restores the fortunes of God's people, Jacob will exult and Israel will rejoice."
  },
  "ws-4301801619fa5b0e15": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:9–12",
    "text": "For those who do harm will be cut off, and those who hope in the Eternal will inherit the land.\nIn a little while the wicked will be gone. You will look carefully at their place and they will not be there.\nThe humble will inherit the land and delight in abundant shalom (peace).\nThe wicked plot against the righteous and gnash their teeth at them."
  },
  "ws-43148ce26b0308c068": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 21:9–12",
    "text": "Your hand will find all Your enemies; Your right hand will find those who hate You.\nYou will make them like a blazing oven when You appear; the Eternal will swallow them in anger, and fire will consume them.\nYou will destroy their fruit from the earth, their descendants from among humanity.\nThey intended evil against you and devised a plot they cannot carry out."
  },
  "ws-4320ef0355d30970a0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 33:17–20",
    "text": "A horse is a false hope for deliverance; despite its strength, it cannot save.\nSee, the eye of the Eternal is upon those who live in awe of God, upon those who hope for divine chesed (steadfast love),\nto rescue their lives from death and keep them alive through famine.\nOur nefesh (living self) waits for the Eternal, our help and our shield."
  },
  "ws-4324a5fc40b13a64de": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 20:5–8",
    "text": "May God grant you what your heart desires and fulfill all your plans.\nWe will sing for joy at your deliverance and raise our banners in the name of our God. May the Eternal fulfill all your requests.\nNow I know that the Eternal has saved the anointed one, answering him from the holy heavens with the saving might of God's right hand.\nSome invoke chariots, others horses; we invoke the name of the Eternal our God."
  },
  "ws-4324ba50cf74bd9e7f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:7–8",
    "text": "Keep away from foolish people; you will find no knowledgeable speech there.\nThe wisdom of the perceptive is understanding their own path; the folly of fools is deception."
  },
  "ws-433f00e8745c74140f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:17–20",
    "text": "He loved cursing, so let the curse come upon him; he took no pleasure in blessing, so let it stay far from him.\nHe clothed himself in cursing like a garment; it entered his body like water and his bones like oil.\nMay it be the garment he wraps around himself, the belt he wears continually.\nMay this be the recompense from YHWH for my accusers and those who speak evil against my life."
  },
  "ws-434cd08bf6f13e57df": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:5–6",
    "text": "An arrogant heart is abhorrent to Adonai; be assured that it will not go unpunished.\nThrough chesed (lovingkindness) and emet (truth), wrongdoing is atoned for; through awe of Adonai, one turns away from harm."
  },
  "ws-43b0345f5a1f237f6a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:19–20",
    "text": "is someone who deceives their neighbor and says, “I was only joking.”\nWithout wood, a fire dies; without gossip, a quarrel falls silent."
  },
  "ws-441e3857c4fc0c563f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 13:5–6",
    "text": "Lest my enemy say, 'I have overcome him,' and my adversaries rejoice when I fall.\nI have trusted in Your chesed (steadfast love); my heart will rejoice in Your deliverance. I will sing to the Eternal One, who has dealt generously with me."
  },
  "ws-44314c87a28c8115f9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:5–8",
    "text": "More than the hairs of my head are those who hate me without cause; strong are the enemies who falsely seek to destroy me. Must I return what I never stole?\nGod, You know my foolishness; my wrongdoing is not hidden from You.\nMay those who wait for You not be ashamed because of me, Adonai, Eternal of heavenly hosts. May those who seek You not be humiliated because of me, God of Israel.\nFor it is for Your sake that I have borne reproach, and shame has covered my face."
  },
  "ws-443ef8887a59bb6639": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 90:5–8",
    "text": "You sweep people away; they become a dream. In the morning they are like grass that comes up anew.\nIn the morning it flourishes and grows; by evening it withers and dries up.\nWe are consumed by your anger, terrified by your fury.\nYou have placed our wrongdoings before you, our hidden faults in the light of your face."
  },
  "ws-4446b8450d31b55611": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:17–18",
    "text": "A net is spread in vain in full view of a bird.\nYet they lie in wait for their own blood, setting an ambush for their own lives."
  },
  "ws-44845c1a401a4ba72a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:25–26",
    "text": "Let your eyes look straight ahead; let your gaze remain fixed before you.\nMake level the path for your feet, and let all your ways be firmly established."
  },
  "ws-44b61eba1e2c36c9ce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 149:1–4",
    "text": "Hallelu-Yah! Sing a new song to YHWH, God's praise in the gathering of the faithful.\nLet Israel rejoice in its maker; let the children of Zion delight in their sovereign.\nLet them praise God's name in dance, making music with drum and lyre.\nFor YHWH delights in God's people and adorns the humble with deliverance."
  },
  "ws-44ca4a5c85edbe1290": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 24:9–10",
    "text": "Lift up your heads, gates! Lift up, ancient doorways, so the Sovereign of glory may enter.\nWho is this Sovereign of glory? The Eternal of hosts is the Sovereign of glory. Selah."
  },
  "ws-44cd93a5b48c6262e9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 17:13–15",
    "text": "Rise, Eternal, confront them and bring them down. Rescue my life from the wicked with Your sword.\nRescue me by Your hand, Eternal, from those whose portion is this earthly life. You fill their bellies from Your hidden stores; their children have their fill and leave what remains to their young.\nAs for me, in justice I will behold Your face; when I awaken, Your likeness will satisfy me."
  },
  "ws-45e484e3148127ccdb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 95:1–4",
    "text": "Come, let us sing joyfully to the Eternal; let us shout to the rock of our deliverance.\nLet us come into God's presence with todah (gratitude), raising songs of praise.\nFor the Eternal is a great God, a great sovereign above all gods.\nThe depths of the earth are in God's hand, and the peaks of the mountains belong to God."
  },
  "ws-46065955844c715f3a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:1–2",
    "text": "Listen, children, to a father's instruction; pay attention so that you may know understanding.\nI give you good teaching; do not abandon my Torah."
  },
  "ws-46457cc93a0acc74df": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:15–16",
    "text": "My child, do not walk their road; keep your feet away from their path.\nTheir feet hurry toward harm; they rush to shed blood."
  },
  "ws-46907fdb38d4bb2b8a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 110:1–4",
    "text": "A psalm of David. YHWH declares to my ruler: “Sit at my right hand until I make your enemies a footstool for your feet.”\nYHWH will extend your staff of strength from Zion: rule in the midst of your enemies.\nYour people offer themselves freely on the day of your power, in sacred splendor; from the womb of dawn comes to you the dew of your youth.\nYHWH has sworn and will not relent: “You are a kohen, a priest, forever, according to the order of Melchizedek.”"
  },
  "ws-46af2eb60a0db0f223": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 7:9–12",
    "text": "The Eternal One judges the peoples. Judge me, Eternal One, according to my righteousness and the integrity within me.\nLet the evil of the wicked come to an end, and establish the righteous. Righteous God, You examine hearts and innermost feelings.\nMy shield rests with God, who rescues those whose hearts are upright.\nGod is a righteous judge, a God who feels indignation every day."
  },
  "ws-46bf22e3e42d8741a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 17:1–4",
    "text": "A prayer of David. Hear my plea for justice, Eternal; attend to my cry. Listen to my prayer, spoken without deceit.\nLet my vindication come from You; may Your eyes see what is right.\nYou have examined my heart, visited me at night, refined me and found nothing; I resolved that my mouth would not transgress.\nIn human affairs, by the words of Your lips, I have kept away from the paths of the violent."
  },
  "ws-46ce00b4c48764efe1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 94:5–8",
    "text": "They crush your people, Eternal One, and oppress your heritage.\nThey kill the widow and the resident stranger, and murder the orphaned.\nThey say, “Yah does not see; the God of Jacob does not notice.”\nUnderstand, unthinking ones among the people! You fools, when will you gain insight?"
  },
  "ws-47027e8a3167c6046f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 39:13–14",
    "text": "Hear my tefillah (prayer), Eternal One, and listen to my cry. Do not be silent before my tears, for I am a stranger with You, a sojourner like all my ancestors.\nLook away from me, so I can regain my strength before I depart and am no longer here."
  },
  "ws-471ff93126de98d602": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 38:1–4",
    "text": "A psalm of David, for remembrance.\nEternal One, do not rebuke me in Your anger or discipline me in Your fury.\nFor Your arrows have struck deep into me, and Your hand has come down upon me.\nThere is no soundness in my flesh because of Your anger; there is no shalom (wholeness) in my bones because of my wrongdoing."
  },
  "ws-47874f14b4dfd0e44f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:165–168",
    "text": "Abundant shalom, peace, belongs to those who love your Torah; nothing makes them stumble.\nI hope for your deliverance, YHWH, and practice your mitzvot.\nMy nefesh keeps your testimonies, and I love them deeply.\nI keep your precepts and testimonies, for all my ways are before you."
  },
  "ws-480111957deb8c1c3d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:13–16",
    "text": "You water the mountains from your upper chambers; the earth is satisfied with the fruit of your works.\nYou make grass grow for the animals and plants for human cultivation, bringing food forth from the earth:\nwine to gladden the human heart, oil to make the face shine, and bread to sustain the human heart.\nThe trees of the Eternal are watered to fullness, the cedars of Lebanon that God planted."
  },
  "ws-4820f87df1dcf063c8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:37–40",
    "text": "You make room for my strides beneath me; my ankles do not give way.\nI pursue my enemies and overtake them; I do not turn back until they are defeated.\nI strike them down so they cannot rise; they fall beneath my feet.\nYou gird me with strength for battle; You subdue those who rise up against me."
  },
  "ws-48594f3cefc3de4dde": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 103:5–8",
    "text": "God satisfies your life with good things; your youth is renewed like an eagle's.\nThe Eternal brings about righteous deeds and justice for all who are oppressed.\nGod made the divine ways known to Moses and divine deeds to the children of Israel.\nThe Eternal is compassionate and gracious, slow to anger and abundant in chesed (steadfast love)."
  },
  "ws-487c807e398acd1446": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 38:9–12",
    "text": "I am numb and deeply crushed; I cry out from the anguish of my heart.\nAdonai (Divine Sovereign), all my longing lies before You, and my sighing is not hidden from You.\nMy heart pounds, my strength has left me, and even the light of my eyes has gone.\nThose who love me and my friends stand away from my affliction, and those close to me keep their distance."
  },
  "ws-489f6733eac3c09bce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:35",
    "text": "‘They hit me and I felt no pain; they beat me and I did not know it. When will I wake? I will seek another drink.’"
  },
  "ws-48ac1b057dde4aba0b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:7–8",
    "text": "The beginning of wisdom is to acquire wisdom; with all you acquire, acquire understanding.\nPrize her and she will lift you up; she will honor you when you embrace her."
  },
  "ws-49bbb67f4606902361": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:25–26",
    "text": "A greedy nefesh (appetite) stirs up conflict; whoever trusts in the Divine will flourish.\nWhoever trusts only their own heart is foolish; whoever walks in wisdom will find safety."
  },
  "ws-49d2722ef154b1c6ba": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 1:4–6",
    "text": "One generation passes and another arrives, while the earth remains forever.\nThe sun rises, the sun sets, and hurries back to the place where it rises again.\nThe wind goes south and turns north; round and round it goes, returning along its own circuits."
  },
  "ws-4a6949830ceb42bac3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:13–16",
    "text": "They cried out to YHWH in their distress, and God saved them from their troubles.\nGod brought them out of darkness and deepest shadow and snapped their chains.\nLet them thank YHWH for steadfast love and for wonders done for humanity.\nFor God broke bronze doors and cut through iron bars."
  },
  "ws-4a80d738d7e29f0915": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:9–12",
    "text": "May his children become orphans and his wife a widow.\nMay his children wander and beg, seeking sustenance far from their ruined homes.\nMay a creditor seize everything he owns, and strangers plunder the fruit of his labor.\nMay no one extend him kindness or show mercy to his orphans."
  },
  "ws-4af9bca29b1d9b62c7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:5–6",
    "text": "then you will understand awe of Adonai and find knowledge of God.\nFor Adonai gives wisdom; knowledge and understanding come from God's own mouth."
  },
  "ws-4afee68fe8f7936a57": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 71:1–4",
    "text": "In You, Eternal One, I have taken refuge; may I never be put to shame.\nIn Your righteousness, rescue me and bring me to safety; turn Your ear to me and save me.\nBe for me a rock of refuge to which I can always come. You have commanded my deliverance, for You are my rock and fortress.\nMy God, rescue me from the hand of the wicked, from the grasp of the unjust and ruthless."
  },
  "ws-4b00aea6f46c2c99a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 113:5–8",
    "text": "Who is like YHWH our God, who dwells on high,\nYet stoops to see the heavens and the earth?\nGod raises the poor from the dust and lifts the needy from the refuse heap,\nTo seat them with nobles, with the honored ones of their people."
  },
  "ws-4b6ed38a8585904e15": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:5–6",
    "text": "Foolish people reject their father's discipline; those who heed correction gain insight.\nThere is abundant treasure in a righteous household; the earnings of wrongdoers bring trouble."
  },
  "ws-4b816c79f20846f0e9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:9–10",
    "text": "Do not speak in the ears of a fool, who will despise the insight of your words.\nDo not move an ancient boundary marker or encroach upon the fields of orphans."
  },
  "ws-4b8ae04a7a4d6a6392": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:15–16",
    "text": "The one who guarantees a stranger's debt will suffer for it; the one who avoids such pledges remains secure.\nA gracious woman gains honor; ruthless people gain wealth."
  },
  "ws-4be4183b053655afc5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:27–28",
    "text": "Can a person scoop fire into their lap without burning their clothes?\nCan a person walk on hot coals without burning their feet?"
  },
  "ws-4bf6e3426087bf7770": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:1–2",
    "text": "One who stiffens their neck despite repeated correction will suddenly break beyond healing.\nWhen the righteous increase, the people rejoice; when a wicked ruler governs, the people groan."
  },
  "ws-4c552bfc1ea99b2e1b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:5–8",
    "text": "Sing to God, make music to God's name; prepare a way for the One who rides through the desert plains. Yah is the name; rejoice in the Divine presence.\nA Parent (avi, father) to orphans and a defender of widows is God in the holy dwelling.\nGod gives the lonely a home and leads prisoners out into well-being; the rebellious dwell in a parched land.\nGod, when You went out before Your people, when You marched through the wilderness. Selah."
  },
  "ws-4c6cb3058f36ab25d9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:29",
    "text": "Penalties are prepared for scoffers, and blows for the backs of fools."
  },
  "ws-4c759df905559229b6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:17–18",
    "text": "Someone who meddles in a quarrel not their own is grabbing a passing dog by its ears.\nLike a deranged person hurling firebrands, arrows, and death,"
  },
  "ws-4ca3fd2f0dca77f23e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:15–16",
    "text": "Laziness brings deep sleep; an idle nefesh (person) will go hungry.\nThose who safeguard a mitzvah (instruction) safeguard their life; those who disregard their ways will die."
  },
  "ws-4cfeb82a0829bafc88": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:9–10",
    "text": "Fools scoff at guilt; goodwill flourishes among the upright.\nThe heart knows the bitterness of its own nefesh (inner life); a stranger cannot share its joy."
  },
  "ws-4d2b7d0e0a9191dabf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:31–32",
    "text": "It was overgrown with thorns, covered in weeds, and its stone wall had collapsed.\nI looked closely and took it to heart; I saw and learned a lesson."
  },
  "ws-4d39115690600a9115": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 43:1–4",
    "text": "Vindicate me, God, and defend my cause against a nation without faithfulness. Rescue me from the deceitful and unjust.\nFor You are the God of my refuge. Why have You rejected me? Why do I walk about mourning under the pressure of the enemy?\nSend out Your light and Your truth. Let them guide me; let them bring me to Your holy mountain and Your dwelling places.\nThen I will come to the altar of God, to God, my deepest joy. I will give thanks to You with a lyre, God, my God."
  },
  "ws-4d6696f4b1489e94b8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 36:13",
    "text": "There the workers of harm have fallen, pushed down and unable to rise."
  },
  "ws-4da5eb67154e9b2f24": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 8:1–3",
    "text": "Who is like the wise, and who knows the meaning of a thing? A person's wisdom lights up their face and transforms its hardness.\nI say: obey the king's command, because of the oath taken before God.\nDo not be hasty to leave his presence, and do not persist in a bad cause, for he can do whatever he pleases."
  },
  "ws-4e13fb5a510a029f45": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 42:9–12",
    "text": "By day the Eternal commands chesed (steadfast love); by night God's song is with me, a tefillah (prayer) to the God of my life.\nI say to God, my rock, “Why have You forgotten me? Why do I walk in mourning under the pressure of the enemy?”\nWith a crushing pain in my bones, my adversaries taunt me, asking me all day, “Where is your God?”\nWhy are you bowed down, my nefesh (living self)? Why are you in turmoil within me? Hope in God, for I will yet give thanks to my God, who lifts up my face."
  },
  "ws-4e15349220b9773505": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 15:5",
    "text": "Who lend money without interest and accept no bribe against the innocent. Those who do these things will never be shaken."
  },
  "ws-4e533d1faa3de66edb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 133:1–3",
    "text": "A song of ascents, of David. How good and how lovely it is when kindred live together in unity.\nIt is like fine oil poured upon the head, flowing down the beard, the beard of Aaron, flowing onto the collar of his robes.\nIt is like the dew of Hermon falling on the mountains of Zion; there YHWH commanded the blessing: life forever."
  },
  "ws-4ee5260d5b37e31881": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:1–2",
    "text": "Dishonest scales are abhorrent to Adonai; a full and honest weight is God's delight.\nWhen arrogance comes, disgrace follows; wisdom dwells with the humble."
  },
  "ws-4f403df05124a2ef20": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:15–16",
    "text": "The leech has two daughters: “Give! Give!” Three things are never satisfied, and four never say, “Enough!”\nSheol (the realm of the dead), a closed womb, land never satisfied with water, and fire that never says, “Enough!”"
  },
  "ws-4f801a88d6f5c0cbd7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 4:1–4",
    "text": "For the leader, with stringed instruments. A psalm of David.\nAnswer when I call, God of my vindication! In my distress You made room for me. Show me grace and hear my prayer.\nPeople, how long will you turn my honor into disgrace, love emptiness and pursue lies? Selah.\nKnow that the Eternal One has set apart the faithful; the Eternal One hears when I call."
  },
  "ws-5042adc4a813f3c41f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:29–32",
    "text": "For sovereignty belongs to the Eternal, who rules over the nations.\nAll the prosperous of the earth will eat and bow down; before God will kneel all who descend to dust, those who cannot keep themselves alive.\nFuture generations will serve God; the Sovereign will be spoken of to the coming generation.\nThey will come and tell of God's righteousness to a people yet to be born, for God has acted."
  },
  "ws-50967dfc133b52c353": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:21–24",
    "text": "Reproach has broken my heart, and I am in despair. I hoped for sympathy, but there was none; I sought comforters and found no one.\nThey put poison in my food, and for my thirst they gave me vinegar to drink.\nMay their table become a trap before them, and their security a snare.\nMay their eyes grow dark so they cannot see; make their loins continually tremble."
  },
  "ws-51236522c175da99fb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:23–24",
    "text": "For the mitzvah (instruction) is a lamp and Torah is light; corrections that teach discipline are the way of life.\nThey will preserve you from a woman who means harm, from the smooth words of a stranger."
  },
  "ws-5123fb6628a7f1ffc2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 62:9–12",
    "text": "Trust in God at every moment, you people; pour out your hearts before the Divine. God is our refuge. Selah.\nPeople of low standing are hevel (vapor, fleeting breath), and those of high standing are an illusion. On the scales they rise, together lighter than a breath.\nDo not put your trust in oppression or set your hopes on robbery; even if wealth increases, do not set your heart on it.\nOnce God has spoken; twice I have heard this: strength belongs to God."
  },
  "ws-5127b0b355997df27f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 83:1–4",
    "text": "A song, a psalm of Asaph.\nGod, do not remain silent; do not be speechless or still, God.\nFor look, Your enemies are in an uproar, and those who hate You have raised their heads.\nThey devise secret plots against Your people and conspire against those You shelter."
  },
  "ws-5144202479c13d154e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:23",
    "text": "They will die for lack of discipline and wander astray through their great folly."
  },
  "ws-5166f468537f3301e6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:13–16",
    "text": "Adonai (Divine Sovereign) laughs at them, knowing that their day is coming.\nThe wicked draw their swords and bend their bows to strike down the poor and needy, to slaughter those who walk uprightly.\nTheir swords will enter their own hearts, and their bows will be broken.\nBetter is the little that the righteous have than the abundance of many wicked people."
  },
  "ws-516d51eb5a91919964": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:33–36",
    "text": "Let the humble see and rejoice! You who seek God, let your hearts come alive!\nFor the Eternal hears the needy and does not despise God's prisoners.\nLet the heavens and the earth praise God, the seas and all that moves within them.\nFor God will save Zion and rebuild the cities of Judah; people will inhabit them and possess her land."
  },
  "ws-51e08240dd93509c6d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 101:5–8",
    "text": "Whoever secretly slanders a neighbor I will cut off; I cannot tolerate haughty eyes and an arrogant heart.\nMy eyes are on the faithful of the land, that they may dwell with me; whoever walks in integrity will serve me.\nNo one who practices deceit will dwell in my house; no one who speaks lies will stand before my eyes.\nMorning by morning I will put an end to all the wicked of the land, cutting off from the city of the Eternal all who cause harm."
  },
  "ws-5217fd337f2ad82ff3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 149:5–8",
    "text": "Let the faithful exult in honor, singing for joy upon their beds.\nLet exaltations of God be in their throats and a double-edged sword in their hands,\nTo exact vengeance upon nations, punishment upon peoples,\nTo bind their kings with chains and their nobles with iron shackles,"
  },
  "ws-521f54b1f957521a2f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:45–48",
    "text": "As soon as they hear of me, they obey me; foreigners come cringing before me.\nForeigners lose heart and tremble as they emerge from their strongholds.\nThe Eternal lives! Blessed is my rock; exalted is the God of my deliverance.\nGod avenges me and subdues peoples beneath me."
  },
  "ws-5247d7d0d90dd338e2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:33–36",
    "text": "God struck their vines and fig trees and shattered the trees of their territory.\nGod spoke, and locusts came, young locusts beyond counting.\nThey devoured every plant in the land and the produce of the soil.\nGod struck every firstborn in their land, the first fruit of all their strength."
  },
  "ws-524a8a65dc760f292a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 35:9–12",
    "text": "Then my nefesh (living self) will rejoice in the Eternal and delight in God's deliverance.\nEvery bone in my body will say: “Eternal One, who is like You? You rescue the poor from those stronger than they are, the poor and needy from those who rob them.”\nViolent witnesses rise against me and question me about things I know nothing about.\nThey repay me with evil for good, leaving me bereft."
  },
  "ws-528c641b3fe209b944": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 135:9–12",
    "text": "God sent signs and wonders within you, Egypt, against Pharaoh and all his servants.\nGod struck many nations and killed powerful kings,\nSihon, king of the Amorites, Og, king of Bashan, and all the kingdoms of Canaan.\nGod gave their land as an inheritance, an inheritance to God's people Israel."
  },
  "ws-52ef80bf5bef0db61e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:113–116",
    "text": "I reject divided loyalties and love your Torah.\nYou are my shelter and my shield; I put my hope in your word.\nGo away from me, you who do harm, so I can safeguard the mitzvot of my God.\nSupport me according to your promise, so I may live; do not let my hope be put to shame."
  },
  "ws-52fc8fd970fe996fe4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:9–10",
    "text": "Then you will understand righteousness, justice and fairness, every good course of action.\nFor wisdom will enter your heart, and knowledge will be delightful to your nefesh (inner being)."
  },
  "ws-5304e5b71873ff9dd8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 139:17–20",
    "text": "How precious to me are your thoughts, God; how vast their sum!\nIf I count them, they outnumber the sand. When I wake, I am still with you.\nIf only you would put an end to the wicked, God! Get away from me, those who shed blood.\nThey speak of you with malicious intent; your adversaries invoke your name falsely."
  },
  "ws-530b7160ee48b43c3d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:17–18",
    "text": "Iron sharpens iron; one person sharpens another.\nWhoever tends a fig tree eats its fruit; whoever watches over their employer will be honored."
  },
  "ws-5325d7e3bdfb7bd5bc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:37–40",
    "text": "They sacrificed their sons and daughters to demons.\nThey shed innocent blood, the blood of their sons and daughters, whom they offered to the idols of Canaan, and the land was polluted by bloodshed.\nThey defiled themselves through their deeds and were unfaithful through their actions.\nYHWH's anger flared against the people, and God recoiled from God's own inheritance."
  },
  "ws-5343dc235b52f64ba0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 9:1–4",
    "text": "For the leader, according to Almut Laben (an uncertain musical designation). A psalm of David.\nI will thank the Eternal One with my whole heart; I will tell of all Your wonders.\nI will rejoice and exult in You; I will sing to Your name, Most High.\nWhen my enemies retreat, they stumble and perish before You."
  },
  "ws-53687b8abb9e1c1dcb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 56:5–8",
    "text": "In God, whose word I praise, in God I trust; I will not fear. What can flesh do to me?\nAll day they distort my words; all their thoughts about me are for evil.\nThey gather and lurk, watching my footsteps, hoping to take my life.\nWill they escape because of their wrongdoing? In anger, bring down the peoples, God."
  },
  "ws-539ff4c1b72a560c70": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:25–26",
    "text": "Cold water for a weary nefesh (living self): good news from a distant land.\nA muddied spring, a polluted source: a righteous person giving way before a wrongdoer."
  },
  "ws-53b07e0a360a0cef17": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:33",
    "text": "Yirat Adonai (awe of the Divine) is the discipline of wisdom; humility comes before honor."
  },
  "ws-53d20e1881474ccb1d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:19–20",
    "text": "My fruit is better than gold, even the finest gold; my harvest is better than choice silver.\nI walk along the road of righteousness, through the paths of justice,"
  },
  "ws-53d37340ed6ef8ad46": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 57:1–4",
    "text": "For the music leader, to the tune of Do Not Destroy. A mikhtam (inscribed song) of David, when he fled from Saul into the cave.\nShow me grace, God, show me grace, for my nefesh (living self) has taken refuge in You. I will shelter in the shadow of Your wings until the danger passes.\nI call to God Most High, to the God who brings things to completion for me.\nGod will reach from the heavens and save me, putting my pursuers to shame. Selah. God will send chesed (steadfast love) and truth."
  },
  "ws-53d436233ed58dfacf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:157–160",
    "text": "My persecutors and adversaries are many; I have not turned away from your testimonies.\nI saw the treacherous and felt revulsion, for they did not keep your promise.\nSee how I love your precepts, YHWH; give me life in keeping with your steadfast love.\nThe essence of your word is truth; every one of your just judgments endures forever."
  },
  "ws-53dc6e350ad8e1d7c8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 32:5–8",
    "text": "I made my wrongdoing known to you and did not conceal my guilt. I said, I will confess my transgressions to the Eternal, and you lifted the burden of my sin. Selah.\nTherefore let every faithful person pray to you while you may be found; even a flood of mighty waters will not reach them.\nYou are my hiding place; you protect me from distress and surround me with songs of rescue. Selah.\nI will give you insight and teach you the road to walk; I will offer counsel with my eye upon you."
  },
  "ws-53e64a0e4b8e8abfc4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 98:9",
    "text": "before the Eternal, who comes to judge the earth. God will judge the world with tzedek (justice) and the peoples with fairness."
  },
  "ws-53e9d8cd606f926e79": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:17–18",
    "text": "“Stolen water tastes sweet, and bread eaten in secret is delightful.”\nThey do not know that the shades of the dead are there, that her guests are in the depths of Sheol."
  },
  "ws-543360f7d2c12933d8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:7–8",
    "text": "Overturn the wicked and they are gone; the household of the righteous stands.\nPeople earn praise for their insight; a twisted heart earns contempt."
  },
  "ws-543485563d73dc5993": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:109–112",
    "text": "My life is always in my hands; I have not forgotten your Torah.\nThe wicked laid a trap for me; I have not wandered from your precepts.\nYour testimonies are my inheritance forever, for they are the joy of my heart.\nI have inclined my heart to practice your statutes always, to the end."
  },
  "ws-5449f3da12eebcc3b9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:15–16",
    "text": "Life is found in the light of a king's face; his favor is a cloud bringing spring rain.\nAcquiring Chochmah (wisdom) is better than gold; acquiring Binah (understanding) is preferable to silver."
  },
  "ws-5487855ffbf9c1f324": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:5–6",
    "text": "Open correction is better than love kept hidden.\nThe wounds of a friend may be faithful; the kisses of an enemy are excessive."
  },
  "ws-54ad708fabab8b4649": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:45–48",
    "text": "God sent swarms that consumed them and frogs that devastated them.\nGod gave their crops to the devouring insects and the fruit of their labor to locusts.\nGod destroyed their vines with hail and their sycamores with frost.\nGod gave over their animals to hail and their livestock to fiery bolts."
  },
  "ws-54d01e966bc84dd57b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 10:16–18",
    "text": "Woe to you, land whose king is a child and whose officials feast in the morning.\nHappy are you, land whose king is of noble birth and whose officials eat at the proper time, for strength rather than drunkenness.\nThrough laziness the roof sags, and through idle hands the house leaks."
  },
  "ws-54fbe09f5e006f35f2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:15–16",
    "text": "Foolish people think their own way is right; wise people listen to advice.\nA fool's anger is known immediately; a perceptive person overlooks an insult."
  },
  "ws-5550f6b19e0568c3f0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 5:1–4",
    "text": "For the leader, with wind instruments (the musical term is uncertain). A psalm of David.\nListen to my words, Eternal One; understand my murmuring.\nAttend to the sound of my cry, my Sovereign and my God, for to You I pray.\nEternal One, in the morning You hear my voice; in the morning I lay my prayer before You and watch."
  },
  "ws-558b51a95e672754b3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:29–30",
    "text": "Whoever brings trouble to their household inherits wind; the foolish will serve those wise of heart.\nThe fruit of the righteous is an etz chayim (tree of life); a wise person gathers souls."
  },
  "ws-55b5d18b99db7d377a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:23–24",
    "text": "until an arrow pierced his liver. Like a bird rushing into a trap, he did not know that his life was at stake.\nNow, children, listen to me; pay attention to the words I speak."
  },
  "ws-55c64b58a7cfd8b414": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:1–2",
    "text": "Words of Agur son of Jakeh, an oracle: the man's declaration to Ithiel, to Ithiel and Ucal (the last words are uncertain).\nI am more ignorant than anyone, without human understanding."
  },
  "ws-561f5311e64cded600": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:13–14",
    "text": "I did not listen to my teachers or incline my ear to those who instructed me.\nI came close to utter ruin in the midst of the assembly and congregation.”"
  },
  "ws-564d0935506842d878": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 137:1–4",
    "text": "By the rivers of Babylon we sat and wept when we remembered Zion.\nOn the willows there we hung our lyres.\nOur captors asked us for songs, our tormentors for joy: “Sing us one of Zion’s songs!”\nHow can we sing YHWH’s song on foreign soil?"
  },
  "ws-5662bb5d8198dd09f2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 45:13–16",
    "text": "The people of Tyre will come with gifts; the rich among the people will seek your favor.\nThe king's daughter is glorious within the palace; her clothing is intertwined with gold.\nIn embroidered garments she is led to the king; her young women companions follow her and are brought to you.\nThey are led with joy and rejoicing; they enter the palace of the king."
  },
  "ws-56999e34231ab7e80d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 52:5–8",
    "text": "You love evil more than good, falsehood more than speaking what is right. Selah.\nYou love all devouring words, you deceitful tongue.\nGod will tear you down forever, seize you and pull you from your tent, uproot you from the land of the living. Selah.\nThe righteous will see and stand in awe, and they will laugh at you:"
  },
  "ws-56c19ebc49837de734": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 129:1–4",
    "text": "A song of ascents. They have oppressed me greatly since my youth, let Israel say.\nThey have oppressed me greatly since my youth, yet they could not overcome me.\nPlowmen plowed across my back; they made long furrows.\nYHWH is just and has cut apart the cords of the wicked."
  },
  "ws-5745381e9b5427a175": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 46:9–12",
    "text": "Come, see the works of the Eternal, who has brought devastation upon the earth.\nGod brings wars to an end throughout the earth, breaks the bow, shatters the spear, and burns the chariots with fire.\nLet go, and know that I am God. I will be exalted among the nations, exalted throughout the earth.\nThe Eternal of heavenly hosts is with us; the God of Jacob is our stronghold. Selah."
  },
  "ws-5767eb999e10a6a729": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 25:13–16",
    "text": "They will dwell in well-being, and their descendants will inherit the land.\nThe intimate counsel of the Eternal is for those who live in awe; God makes the covenant known to them.\nMy eyes are always turned toward the Eternal, who will free my feet from the net.\nTurn toward me and be gracious to me, for I am alone and afflicted."
  },
  "ws-577b603b4fe0163f4f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:19–20",
    "text": "a false witness who breathes lies, and anyone who sows discord among siblings.\nGuard your father's instruction, my child, and do not abandon your mother's Torah (teaching)."
  },
  "ws-57a4be862ede945a6a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:17–18",
    "text": "She girds herself with strength and makes her arms powerful.\nShe sees that her trading is profitable; her lamp does not go out at night."
  },
  "ws-57ddd58f35e67b9b98": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:41–44",
    "text": "May your chesed, steadfast love, reach me, YHWH, and your deliverance according to your promise.\nThen I will have an answer for anyone who mocks me, for I trust in your word.\nDo not completely take the word of truth from my mouth, for I wait with hope for your judgment.\nI will keep your Torah continually, forever and ever."
  },
  "ws-58342588bcd5293b3b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 38:17–20",
    "text": "For I said, “Do not let them rejoice over me or boast against me when my foot slips.”\nFor I am on the verge of falling, and my pain is always before me.\nI acknowledge my wrongdoing; I am troubled by my sin.\nMy enemies are vigorous and strong, and those who hate me without cause are many."
  },
  "ws-58aa154eb7b4570767": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:25–26",
    "text": "Strike a scoffer and the inexperienced will learn caution; correct a discerning person and they will gain knowledge.\nA son who mistreats his father and drives away his mother brings shame and disgrace."
  },
  "ws-58bfb0e2a52419da3b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 7:1–4",
    "text": "A shigayon (a kind of song) of David, sung to the Eternal One concerning Cush the Benjaminite.\nEternal One, my God, in You I take refuge. Save me from all who pursue me; deliver me.\nOtherwise they may tear me apart like a lion, ripping my life away with no one to rescue me.\nEternal One, my God, if I have done this, if there is injustice on my hands,"
  },
  "ws-591d0d1887dc6232e5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:5–8",
    "text": "They repay me with harm for good, and hatred for my love.\nAppoint a wicked person over him; let an accuser stand at his right hand.\nWhen he is judged, may he be found guilty, and may his prayer count as wrongdoing.\nMay his days be few; may someone else take his office."
  },
  "ws-5923f4de0e33e177fc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:5–6",
    "text": "It is wrong to favor a wicked person and deny a righteous person justice.\nA fool's lips bring them into conflict; their mouth calls for blows."
  },
  "ws-5a2bf96cca21cebb48": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 63:5–8",
    "text": "So I will bless You throughout my life; in Your name I will lift my hands.\nMy nefesh (living self) is satisfied as with rich food, and my mouth praises You with joyful lips.\nWhen I remember You on my bed, I reflect on You through the watches of the night.\nFor You have been my help; in the shadow of Your wings I sing for joy."
  },
  "ws-5a2fd5c814c87d8164": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:15–16",
    "text": "A wealthy person's fortune is their fortified city; the poor are devastated by their poverty.\nThe wage of the righteous leads to life; the harvest of the wicked leads to sin."
  },
  "ws-5a5fbefb2cac124eb8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:1–2",
    "text": "My child, keep my words; store my mitzvot (instructions) close to you.\nKeep my instructions and live; guard my Torah (teaching) like the pupil of your eye."
  },
  "ws-5a6e4e4c214a7859d1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:7–8",
    "text": "Some pretend to be rich and have nothing; others pretend to be poor and have abundant wealth.\nWealth can ransom a person's life; a poor person hears no such threat."
  },
  "ws-5a90416cb2e4857d71": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 136:5–8",
    "text": "Who made the heavens with understanding; God's chesed endures forever.\nWho spread the earth over the waters; God's chesed endures forever.\nWho made great lights; God's chesed endures forever.\nThe sun to govern the day; God's chesed endures forever."
  },
  "ws-5ac4eea900d4aede6e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:5–8",
    "text": "God established a testimony in Jacob and placed Torah (teaching) in Israel, commanding our ancestors to make these things known to their children,\nso that a future generation might know, children yet to be born who would rise and tell their own children,\nso that they would place their trust in God, not forget God's deeds, and keep God's mitzvot (commandments).\nMay they not become like their ancestors, a stubborn and rebellious generation, a generation whose heart was not steady and whose ruach (spirit) was not faithful to God."
  },
  "ws-5acc87957dbe3bf6dd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:25–28",
    "text": "Human beings ate the bread of the mighty; God sent them provisions until they were satisfied.\nGod sent an east wind through the heavens and guided the south wind with divine power.\nGod rained meat upon them like dust, and winged birds like the sand of the seas.\nGod caused them to fall in the midst of the camp, around their dwellings."
  },
  "ws-5b3b12e1d47f7d1455": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 91:13–16",
    "text": "You will tread upon lions and cobras, trample young lions and serpents.\n“Because this person is devoted to me, I will rescue them; I will protect them because they know my name.\nThey will call to me and I will answer; I will be with them in distress, deliver them and honor them.\nI will satisfy them with long life and let them see my deliverance.”"
  },
  "ws-5bb0fb1b130064cf79": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 139:21–24",
    "text": "Do I not hate those who hate you, YHWH? Do I not recoil from those who rise against you?\nI hate them with utter hatred; they have become my enemies.\nSearch me, God, and know my heart; examine me and know my troubled thoughts.\nSee whether there is a harmful way within me, and guide me on the enduring path."
  },
  "ws-5bb971044eef1173f5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 66:9–12",
    "text": "God has kept us among the living and has not let our feet slip.\nFor You have tested us, God; You have refined us as silver is refined.\nYou brought us into a trap and laid a heavy burden upon our backs.\nYou let people ride over our heads. We went through fire and water, and You brought us out into abundance."
  },
  "ws-5bd34d93b49dbd92e1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:13–14",
    "text": "The lazy person says, “A lion is on the road! A lion in the streets!”\nA door turns on its hinge, and a lazy person turns on their bed."
  },
  "ws-5bece9a18a3161f5e5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 80:13–16",
    "text": "Why have You broken down its fences, so that all who pass by pick its fruit?\nThe wild boar from the forest devours it, and creatures of the field feed upon it.\nGod of heavenly hosts, please return! Look down from the heavens and see; tend this vine.\nTend the stock Your right hand planted, the son You strengthened for Yourself."
  },
  "ws-5bfdd92332bcc905ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 123:1–4",
    "text": "A song of ascents. I lift my eyes to you, who dwell in the heavens.\nAs servants look to their masters’ hands, as a servant woman looks to her mistress’s hand, our eyes look to YHWH our God until God shows us grace.\nBe gracious to us, YHWH, be gracious; we have had our fill of contempt.\nOur souls have had enough of the mockery of the complacent, the contempt of the arrogant."
  },
  "ws-5c2de9cf92ec7535b6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:101–104",
    "text": "I have restrained my feet from every harmful path, so I can keep your word.\nI have not turned away from your judgments, for you have taught me.\nHow sweet your promise is to my palate, sweeter than honey to my mouth!\nFrom your precepts I gain understanding; therefore I reject every false path."
  },
  "ws-5c53ed39b622bd3c6e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:31",
    "text": "If righteous people receive their due in this world, how much more the wicked and those who do wrong."
  },
  "ws-5c59a76d361b425a56": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 137:5–8",
    "text": "If I forget you, Jerusalem, may my right hand forget its skill.\nMay my tongue cling to the roof of my mouth if I do not remember you, if I do not set Jerusalem above my greatest joy.\nRemember against the people of Edom, YHWH, the day of Jerusalem, when they said, “Tear it down, tear it down to its foundations!”\nDaughter Babylon, destined for devastation, happy is the one who repays you for what you did to us."
  },
  "ws-5c5f8937334f33c3d2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 132:5–8",
    "text": "Until I find a place for YHWH, a dwelling for the Mighty One of Jacob.”\nWe heard of it in Ephrathah; we found it in the fields of Yaar.\nLet us enter God's dwelling places; let us bow at God's footstool.\nRise, YHWH, to your resting place, you and the ark of your strength."
  },
  "ws-5c74a985222cd500fc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 112:5–8",
    "text": "Good comes to the person who gives generously and lends, who conducts their affairs with justice.\nThey will never be shaken; the righteous will be remembered forever.\nThey will not fear bad news; their heart is steady, trusting in YHWH.\nTheir heart is firm and unafraid, until they look upon their adversaries."
  },
  "ws-5c9b42e16ba4942580": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:17–20",
    "text": "Dogs surround me; a gang of evildoers encircles me; like a lion at my hands and feet. [The last Hebrew phrase is difficult.]\nI can count all my bones; they stare and gloat over me.\nThey divide my garments among themselves and cast lots for my clothing.\nBut You, Eternal, do not stay far away; my strength, hurry to help me."
  },
  "ws-5c9f05fe9c797d37b9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:3–4",
    "text": "May chesed (lovingkindness) and emet (truthfulness) never leave you. Bind them around your neck; inscribe them on the tablet of your heart.\nThen you will find favor and good regard in the eyes of God and other people."
  },
  "ws-5caa056647cefa8519": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 55:1–4",
    "text": "For the music leader, with stringed instruments. A maskil (reflective song) of David.\nListen, God, to my tefillah (prayer); do not hide Yourself from my plea.\nAttend to me and answer me. I am restless in my complaint and groan,\nbecause of the voice of the enemy, the oppression of the wicked; they heap trouble upon me and hate me in their anger."
  },
  "ws-5cb0b95e1ab7ba717c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:17–18",
    "text": "Visit your neighbor's house sparingly, lest they grow tired of you and resent you.\nA club, a sword, a sharpened arrow: someone who bears false witness against their neighbor."
  },
  "ws-5d5fdd445c6303c44d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 66:17–20",
    "text": "With my mouth I called to God, and praise was upon my tongue.\nIf I had cherished wrongdoing in my heart, Adonai (Divine Sovereign) would not have listened.\nBut God has heard; God has attended to the voice of my tefillah (prayer).\nBlessed is God, who has not turned away my prayer or withheld chesed (steadfast love) from me."
  },
  "ws-5d7227f145a83d068c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:3–4",
    "text": "Do not crave the ruler's delicacies, for that food is deceptive.\nDo not exhaust yourself trying to become wealthy; have the sense to stop."
  },
  "ws-5dcf82b009540ee22a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 108:1–4",
    "text": "A song, a psalm of David.\nMy heart is steady, God; I will sing and make music with my whole being.\nAwake, harp and lyre! I will awaken the dawn.\nI will thank you among the peoples, YHWH, and sing your praise among the nations."
  },
  "ws-5dd6c1e914b2c2f399": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 98:1–4",
    "text": "A psalm. Sing to the Eternal a new song, for God has done wonders; God's right hand and holy arm have won victory.\nThe Eternal has made deliverance known, revealing God's justice before the eyes of the nations.\nGod has remembered chesed (steadfast love) and faithfulness toward the house of Israel; all the ends of the earth have seen the deliverance of our God.\nShout joyfully to the Eternal, all the earth; burst into song, rejoice and make music."
  },
  "ws-5df59e0eafb13ebf66": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:5–8",
    "text": "My heart is struck down and withered like grass, for I forget to eat my bread.\nFrom the sound of my groaning, my bones cling to my flesh.\nI am like a desert bird (qa'at), like an owl among ruins.\nI lie awake; I am like a solitary bird on a rooftop."
  },
  "ws-5e34fcdf27236f3c78": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:3–4",
    "text": "Adonai will not let a righteous person's nefesh (life) hunger, but frustrates the craving of wrongdoers.\nA slack hand brings poverty; the hand of diligent people brings wealth."
  },
  "ws-5e37f353468e49c281": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:9–10",
    "text": "Honor Adonai with your wealth and with the first of all your harvest.\nThen your barns will be filled with abundance, and your vats will overflow with new wine."
  },
  "ws-5e52e18d5c631e4904": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 36:9–12",
    "text": "They drink their fill from the abundance of Your house, and You give them water from the stream of Your delights.\nFor with You is the source of life; in Your light we see light.\nExtend Your chesed (steadfast love) to those who know You, Your righteousness to the upright in heart.\nDo not let the foot of arrogance come against me or the hand of the wicked drive me away."
  },
  "ws-5e7edba999a0390b95": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:3–4",
    "text": "Entrust your actions to Adonai, and your plans will take shape.\nAdonai has made everything for its purpose, even the wicked for a day of trouble."
  },
  "ws-5eda5ae9bd488b50ef": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 9:1–3",
    "text": "I took all this to heart and sought to understand it: the righteous and the wise, and their deeds, are in the hand of God. People cannot know what awaits them, whether love or hatred. Everything lies before them.\nThe same fate comes to everyone: the righteous and the wicked, the good, the ritually pure and impure, those who offer sacrifices and those who do not. What happens to the good happens to those who go astray; to those who take an oath and those who are afraid to swear.\nThis is the evil in everything done under the sun: one fate awaits them all. Human hearts, too, are full of evil and madness throughout their lives, and afterward they go to the dead."
  },
  "ws-5f99345f1b817937d9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 16:1–4",
    "text": "A miktam (poem) of David. Guard me, God, because I have taken refuge in You.\nI say to the Eternal: You are my Sovereign; I have no good apart from You.\nAs for the holy people in the land, the noble ones, all my delight is in them.\nThe sorrows of those who rush after another god multiply. I will pour none of their offerings of blood or carry their names on my lips."
  },
  "ws-5fc257ea9f347b2a01": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:5–6",
    "text": "Answer a fool according to their folly, or they will think themselves wise.\nSending a message by a fool is cutting off your own feet and drinking violence."
  },
  "ws-5fd99a90f1fd14bbf0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:7–8",
    "text": "A child who keeps Torah (instruction) shows understanding; one who keeps company with gluttons brings shame to their father.\nWhoever increases their wealth through interest and unjust profit gathers it for someone who will show kindness to the poor."
  },
  "ws-60295d967b0cd1a87d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:11–12",
    "text": "Rescue those being taken away to die; hold back those stumbling toward slaughter.\nIf you say, “We knew nothing about this,” does the One who weighs hearts not understand? The One who guards your nefesh (life) knows, and will repay each person according to their deeds."
  },
  "ws-60c9e0febd1fe8e195": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:31–32",
    "text": "Yet if caught, they must repay sevenfold, even giving all the wealth of their household.\nSomeone who commits adultery lacks good judgment; whoever does this destroys their own nefesh (life)."
  },
  "ws-60f1af3ef5d8179620": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 19:1–4",
    "text": "For the music director. A psalm of David.\nThe heavens tell of God's glory; the expanse declares the work of God's hands.\nDay pours speech into day, and night conveys knowledge to night.\nThere is no speech, no spoken word; their voice is not heard."
  },
  "ws-6143812379b16dd7dc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:19–20",
    "text": "Listen, my child, become wise, and guide your heart along the way.\nDo not join those who drink wine to excess or gorge themselves on meat."
  },
  "ws-61f103019932620b00": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:13–14",
    "text": "Hold fast to musar (discipline); do not let go. Guard it, for it is your life.\nDo not enter the path of the wicked or proceed along the way of evildoers."
  },
  "ws-627c979e47d3f1c413": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:15–16",
    "text": "whose roads are crooked and whose paths lead astray.\nThey will rescue you from a woman outside your covenant, from a stranger whose words are smooth,"
  },
  "ws-62db10d2c12cfa195c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 145:9–12",
    "text": "YHWH is good to all, and God's compassion extends to all that God has made.\nAll your works will thank you, YHWH, and your faithful ones will bless you.\nThey will speak of the glory of your malchut, your sovereignty, and tell of your strength.\nTo make known to all humanity God's mighty deeds and the splendid glory of God's sovereignty."
  },
  "ws-62e4f7f8f9e68ddd44": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:11–12",
    "text": "Those who work their soil have enough bread; those who chase empty things lack discernment.\nThe wicked covet the spoils of evildoers; the roots of the righteous bear fruit."
  },
  "ws-62e770af48c7308889": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 77:21",
    "text": "You led Your people like a flock, by the hand of Moses and Aaron."
  },
  "ws-631fe48752592e0e25": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:11–12",
    "text": "Honest scales and balances belong to Adonai; all the weights in the bag are God's work.\nDoing wrong is abhorrent to kings, for a throne is established through righteousness."
  },
  "ws-6369d461cf1a493de6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:13–15",
    "text": "Whenever anyone eats, drinks, and experiences goodness in all their work, that is a gift from God.\nI know that whatever God does will endure forever. Nothing can be added to it or taken away from it. God has done this so that people may stand in awe before the Divine.\nWhat is now has already been; what will be has already been. God seeks what has been driven away."
  },
  "ws-636b39a39577e21269": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:7–8",
    "text": "Like legs that hang limp and cannot walk is a proverb in the mouth of fools.\nGiving honor to a fool is like tying a stone into a sling."
  },
  "ws-642551f14672bd9d9c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 83:17–19",
    "text": "Fill their faces with shame, so they may seek Your name, Eternal One.\nMay they be ashamed and terrified forever, may they be humiliated and perish.\nLet them know that You, whose name is the Eternal, are alone the Most High over all the earth."
  },
  "ws-64308703cb321269ae": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 72:1–4",
    "text": "Of Solomon. God, give Your judgments to the king and Your righteousness to the king's son.\nMay he judge Your people with tzedek (justice) and Your poor with fairness.\nMay the mountains bring shalom (peace) to the people, and the hills, through righteousness.\nMay he defend the poor among the people, save the children of the needy, and crush the oppressor."
  },
  "ws-6489b42d5fffc0eeae": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:25–26",
    "text": "When the grass disappears, new growth appears, and the plants of the hills are gathered,\nlambs provide you with clothing, and goats provide the price of a field;"
  },
  "ws-64ae796da15a54e374": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:25–26",
    "text": "A truthful witness saves lives; one who breathes lies spreads deception.\nYirat Adonai (awe of the Divine) is a strong refuge, offering shelter to one's children."
  },
  "ws-64bd85de63fb2678f7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 72:5–8",
    "text": "May they stand in awe of You as long as the sun endures and in the presence of the moon, generation after generation.\nMay he descend like rain on mown grass, like showers that water the earth.\nIn his days may the righteous flourish, and may shalom (peace) abound until the moon is no more.\nMay he rule from sea to sea, from the River to the ends of the earth."
  },
  "ws-64ec894dc578b073b4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:27–28",
    "text": "A person of malice digs up trouble, and their lips are a scorching fire.\nA deceitful person spreads conflict; gossip separates close friends."
  },
  "ws-65033d58aa2ab6f31e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 84:5–8",
    "text": "Happy are those who dwell in Your house; they will continue to praise You. Selah.\nHappy are those whose strength is in You, whose hearts hold the paths of pilgrimage.\nAs they pass through the Valley of Baca, they make it a spring; the early rain also covers it with blessings.\nThey go from strength to strength; each appears before God in Zion."
  },
  "ws-65138a5694aedcfc0b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:7–9",
    "text": "I bought enslaved men and women, and there were people born into slavery in my household. I also owned more herds and flocks than anyone before me in Jerusalem.\nI collected silver and gold, the treasures of kings and provinces. I acquired singers, men and women, and human pleasures, including many concubines (the Hebrew phrase is uncertain).\nI became greater and surpassed everyone who came before me in Jerusalem. My wisdom, too, remained with me."
  },
  "ws-6574246e9969a91394": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:3–4",
    "text": "The eyes of Adonai watch everywhere, seeing evildoers and good people alike.\nHealing speech is an etz chayim (tree of life); twisted speech breaks the ruach (spirit)."
  },
  "ws-659bc91bf0fb200228": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:11–12",
    "text": "For their go'el (redeemer) is strong and will plead their case against you.\nBring your heart to discipline and your ears to words of knowledge."
  },
  "ws-65bb02461667414bb6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 54:9",
    "text": "For You have rescued me from every distress, and my eyes have seen the defeat of my enemies."
  },
  "ws-65c10be43e41e639ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 32:9–11",
    "text": "Do not be like a horse or mule without understanding, whose trappings of bit and bridle must hold it in check or it will not come near you.\nMany are the pains of those who do evil, but chesed (steadfast love) surrounds whoever trusts in the Eternal.\nRejoice in the Eternal and be glad, you righteous ones; sing out, all whose hearts are upright."
  },
  "ws-65cc9c74688dd99866": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 10:5–8",
    "text": "Their ways prosper continually; Your judgments are far beyond their sight. They scoff at all their adversaries.\nThey say in their hearts, 'I will never be shaken; generation after generation will pass without my experiencing harm.'\nTheir mouths are full of curses, deceit and oppression; trouble and wrongdoing lie beneath their tongues.\nThey wait in ambush near settlements; in hiding they kill the innocent, watching for the helpless."
  },
  "ws-65d25a72698164668a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 127:5",
    "text": "Happy is the person who fills their quiver with them; they will not be ashamed when they confront opponents at the city gate."
  },
  "ws-6662f1f59eabca098a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 77:5–8",
    "text": "You held my eyelids open; I was so troubled I could not speak.\nI thought about days long ago, about the years of ages past.\nAt night I remember my song; I speak with my heart, and my ruach (spirit) searches.\nWill Adonai (Divine Sovereign) reject forever and never again show favor?"
  },
  "ws-6692e259c8b70de2be": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:7–8",
    "text": "Two things I ask of You; do not withhold them from me before I die.\nKeep falsehood and deceit far from me; give me neither poverty nor riches, only the food allotted to me."
  },
  "ws-66b3b08907683eb5f2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:31–32",
    "text": "Gray hair is a crown of tiferet (beauty and dignity), found along the path of righteousness.\nPatience is better than might; governing one's own ruach (spirit) is better than conquering a city."
  },
  "ws-66b829a86a7d996dbb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:35–36",
    "text": "For whoever finds me finds life and gains favor from Adonai.\nBut whoever misses me harms their own nefesh (life); all who hate me love death.”"
  },
  "ws-66dd83c42aa1821518": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:15–16",
    "text": "Constant dripping on a rainy day and a quarrelsome wife are alike.\nTrying to restrain her is trying to restrain the wind or grasp oil in your right hand."
  },
  "ws-66eeba9cad97af7fd2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 12:13–14",
    "text": "The end of the matter, when everything has been heard: stand in awe of God and keep God's mitzvot (commandments), for this is the whole of human life.\nFor God will bring every deed into judgment, including every hidden thing, whether good or evil."
  },
  "ws-66fb0eb546064c1ee6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:1–4",
    "text": "Bless the Eternal, my nefesh (soul)! Eternal One my God, you are very great; you are clothed in majesty and splendor.\nWrapped in light like a garment, you stretch out the heavens like a tent cloth.\nYou lay the beams of your upper chambers in the waters, make the clouds your chariot and move on the wings of the wind.\nYou make winds your messengers and flaming fire your servants."
  },
  "ws-673bf9388a9330896a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:29–32",
    "text": "You hide your face, they are terrified; you withdraw their ruach (breath), they die and return to their dust.\nYou send out your ruach (breath of life), they are created, and you renew the face of the earth.\nMay the glory of the Eternal last forever; may the Eternal rejoice in God's works.\nGod looks at the earth and it trembles; God touches the mountains and they smoke."
  },
  "ws-67512281ebab9933a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 137:9",
    "text": "Happy is the one who seizes your little children and dashes them against the rock."
  },
  "ws-681302500391304a5a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:23–24",
    "text": "These too are sayings of the wise: showing favoritism in judgment is wrong.\nPeople will curse the one who declares a wrongdoer innocent; nations will condemn them."
  },
  "ws-68336f35d5be8e64e5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:17–18",
    "text": "I sprinkled my bed with myrrh, aloes, and cinnamon.\nCome, let us drink deeply of lovemaking until morning and delight in each other's embrace."
  },
  "ws-68976f6c1b5f9444a9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 84:9–12",
    "text": "Eternal One, God of heavenly hosts, hear my tefillah (prayer); listen, God of Jacob. Selah.\nLook upon our shield, God; behold the face of Your anointed one.\nFor a day in Your courts is better than a thousand elsewhere. I would rather stand at the threshold of the house of my God than dwell in the tents of wickedness.\nFor the Eternal God is a sun and a shield. The Eternal gives grace and kavod (glory), withholding no good thing from those who walk with integrity."
  },
  "ws-69102a5ccd22429240": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:65–68",
    "text": "Then Adonai (Divine Sovereign) awoke as from sleep, like a warrior stirred by wine.\nGod struck the adversaries back and put them to lasting shame.\nGod rejected the tent of Joseph and did not choose the tribe of Ephraim.\nGod chose the tribe of Judah, Mount Zion, which God loved."
  },
  "ws-69ea35a83c0b3e96fb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 9:21",
    "text": "Fill them with awe, Eternal One, so the nations know they are mortal. Selah."
  },
  "ws-6a32eae9c5cf764d36": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:17–18",
    "text": "Better a meal of vegetables where there is love than a fattened ox where there is hatred.\nA hot-tempered person stirs conflict; a patient person quiets a quarrel."
  },
  "ws-6a3ab8789f9de04099": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:9–10",
    "text": "Those who overlook an offense seek love; those who keep repeating a grievance divide close friends.\nA rebuke penetrates a discerning person more deeply than a hundred blows to a fool."
  },
  "ws-6a44312e0a936b0cea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:7–8",
    "text": "When someone's ways please Adonai, even their enemies are brought to peace with them.\nBetter a little with tzedakah (righteousness) than abundant earnings without justice."
  },
  "ws-6ab538975737934bd1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:21–22",
    "text": "An inheritance seized in haste at the beginning will bring no blessing in the end.\nDo not say, ‘I will repay this evil.’ Wait for YHWH, who will deliver you."
  },
  "ws-6bad0224f191ca8110": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 77:1–4",
    "text": "For the music leader, according to Jeduthun. A psalm of Asaph.\nMy voice rises to God, and I cry out; my voice rises to God, who listens to me.\nOn the day of my distress I sought Adonai (Divine Sovereign); through the night my hand was stretched out without tiring, and my nefesh (living self) refused to be comforted.\nI remember God and groan; I meditate, and my ruach (spirit) grows faint. Selah."
  },
  "ws-6c09f9ca99b82972aa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:17–18",
    "text": "Whoever holds to instruction is on the path to life; whoever abandons correction leads others astray.\nThose who hide hatred have lying lips; anyone who spreads slander is foolish."
  },
  "ws-6c26841e97b7e65521": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:1–4",
    "text": "Give thanks to YHWH; call on the sacred name. Tell the peoples what God has done.\nSing to God, make music, and speak of all the wonders.\nCelebrate the holy name; may the hearts of those who seek YHWH rejoice.\nSeek YHWH and divine strength; seek God's presence continually."
  },
  "ws-6c27ffaef893ceaf68": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 15:1–4",
    "text": "A psalm of David. Eternal One, who may dwell in Your tent? Who may live on Your holy mountain?\nThose who walk with integrity, practice tzedek (justice), and speak truth from their hearts,\nWho do not slander with their tongues, harm their neighbors or heap disgrace on those close to them,\nWho reject what is contemptible and honor those who stand in awe of the Eternal One; who keep their oaths even when it costs them,"
  },
  "ws-6c2a3166dfd6460f8a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:9–10",
    "text": "Better to have little status and a servant than to put on airs and lack bread.\nA righteous person knows the needs of their animal's nefesh (living being); even the compassion of wrongdoers is cruel."
  },
  "ws-6c42a8e10085f0b1ff": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:19–21",
    "text": "Who knows whether that person will be wise or foolish? They will have control over everything I worked for and used my wisdom to achieve under the sun. This, too, is hevel (vapor, fleeting breath).\nI turned away and let my heart despair over all the work I had done under the sun.\nFor a person may work with wisdom, knowledge, and skill, only to leave their share to someone who did none of the work. This, too, is hevel and a great wrong."
  },
  "ws-6cdb47ccf6aafb4d1c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:29–30",
    "text": "when God set a boundary for the sea so its waters could not overstep the divine command, when God marked out earth's foundations.\nI was beside God as an amon (a master artisan, or perhaps a cherished child), a delight day after day, playing before God at every moment,"
  },
  "ws-6ce48b40f9c3cec3bb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:23–24",
    "text": "What righteous people desire is good; what wrongdoers can expect is wrath.\nSome give freely yet gain still more; others withhold what is due and end up in need."
  },
  "ws-6d6b3a52f7fa44a079": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:3–4",
    "text": "A poor person who oppresses the vulnerable is a driving rain that leaves no food.\nThose who abandon Torah (instruction) praise wrongdoing; those who keep Torah oppose them."
  },
  "ws-6d987a324bd444995b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:125–128",
    "text": "I am your servant; give me understanding so I can know your testimonies.\nIt is time for YHWH to act; they have broken your Torah.\nTherefore I love your mitzvot more than gold, more than refined gold.\nTherefore I regard every one of your precepts as right, and reject every false path."
  },
  "ws-6e1ad979e19bdbc58f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:7–8",
    "text": "She has no commander, overseer or ruler,\nyet she prepares her food in summer and gathers her provisions at harvest."
  },
  "ws-6e3b1a0fc81bb7446c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 88:5–8",
    "text": "I am counted among those who descend to the pit; I have become like a person without strength.\nCut loose among the dead, like the slain lying in the grave, whom You no longer remember, who are cut off from Your hand.\nYou have placed me in the lowest pit, in dark places, in the depths.\nYour fury weighs heavily upon me; You have afflicted me with all Your breakers. Selah."
  },
  "ws-6eb7f95e41fc786efe": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:19–20",
    "text": "A lazy person's way is a thorny hedge; the path of the upright is a clear road.\nA wise child makes their father happy; foolish people despise their mother."
  },
  "ws-6ec81b1b2b51798173": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 7:5–8",
    "text": "If I have repaid someone at peace with me with evil, or plundered my adversary without cause,\nThen let an enemy pursue and overtake me, trample my life to the ground and leave my honor in the dust. Selah.\nRise, Eternal One, in Your anger; rise above the fury of my adversaries. Wake on my behalf; You have ordained justice.\nLet the assembly of nations surround You; return to Your heights above it."
  },
  "ws-6ecf7330c2042a6959": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:11–12",
    "text": "I have taught you the road of wisdom; I have guided you along upright paths.\nWhen you walk, your steps will not be cramped; when you run, you will not stumble."
  },
  "ws-6eec4d7aba5236aecb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 11:7–9",
    "text": "Light is sweet, and it is good for the eyes to see the sun.\nHowever many years people live, let them rejoice in all of them and remember the days of darkness, for there will be many. All that comes is hevel (vapor, fleeting breath).\nRejoice, young person, in your youth, and let your heart gladden you in the days of your youth. Walk in the ways of your heart and the sights of your eyes, knowing that for all these things God will bring you into judgment."
  },
  "ws-6f2206ea194e9b3cbf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 38:21–23",
    "text": "Those who repay good with evil oppose me because I pursue what is good.\nDo not abandon me, Eternal One, my God; do not be far from me.\nHurry to my help, Adonai, my deliverance."
  },
  "ws-6f8116d78de83123c8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:25–26",
    "text": "A path may seem right to someone, yet in the end it leads toward death.\nA worker's appetite works for them; their hunger urges them on."
  },
  "ws-6fa9cf583c9ba38c79": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:21–22",
    "text": "Be assured: wrongdoing will not go unpunished, but the descendants of the righteous will escape.\nA beautiful woman without discernment is like a golden ring in a pig's snout."
  },
  "ws-708874df0103f4ee1f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:21–22",
    "text": "A crucible tests silver and a furnace tests gold; a person is tested by the praise they receive.\nEven if you pound a fool with grain in a mortar using a pestle, their folly will not leave them."
  },
  "ws-70adaaeb82c67cb645": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:37–40",
    "text": "Turn my eyes away from empty things; give me life through your way.\nFulfill your promise to your servant, the promise that inspires awe of you.\nRemove the disgrace I dread, for your judgments are good.\nSee how I long for your precepts; give me life through your justice."
  },
  "ws-70b5530b3034ed2fc0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 144:13–15",
    "text": "May our storehouses be filled with every kind of produce; may our flocks multiply by thousands, by tens of thousands in our fields.\nMay our cattle be well laden; may there be no breach, no exile, and no cry of distress in our streets.\nHappy are the people for whom this is so; happy are the people whose God is YHWH."
  },
  "ws-70d423356eedc5f980": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 43:5",
    "text": "Why are you bowed down, my nefesh (living self)? Why are you in turmoil within me? Hope in God, for I will yet give thanks to my God, who lifts up my face."
  },
  "ws-70d92557e6a98d87b7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 150:1–4",
    "text": "Hallelu-Yah! Praise God in God's sanctuary; praise God in the vast expanse of divine strength.\nPraise God for mighty deeds; praise God for boundless greatness.\nPraise God with the blast of the shofar; praise God with harp and lyre.\nPraise God with drum and dance; praise God with strings and flute."
  },
  "ws-70e64a65d2d82b23d4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 136:1–4",
    "text": "Give thanks to YHWH, for God is good; God's chesed, lovingkindness, endures forever.\nGive thanks to God above all gods; God's chesed endures forever.\nGive thanks to the sovereign above all rulers; God's chesed endures forever.\nTo the one who alone works great wonders; God's chesed endures forever."
  },
  "ws-710a4c7f1247c3dab3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:25–26",
    "text": "The cravings of the lazy destroy them because their hands refuse to work.\nAll day long the greedy crave more; the righteous give without holding back."
  },
  "ws-712e28f6a4ef036fb5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:29–30",
    "text": "The glory of the young is their strength; the splendor of elders is their silver hair.\nBruising wounds scour away evil, and blows reach the deepest chambers of the body."
  },
  "ws-71a9ffbe01e4f8bf81": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:23–24",
    "text": "Her husband is known at the city gates, where he sits with the elders of the land.\nShe makes linen garments and sells them, supplying belts to the merchant."
  },
  "ws-722d20594d05cbd586": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:13–16",
    "text": "Those who sit at the city gate talk about me; I am the subject of songs sung by those who drink.\nBut my tefillah (prayer) is to You, Eternal One, at a time of favor. God, in Your abundant chesed (steadfast love), answer me with the truth of Your deliverance.\nRescue me from the mud; do not let me sink. Let me be rescued from those who hate me and from deep waters.\nDo not let the water's current sweep over me, or the depths swallow me; do not let the pit close its mouth over me."
  },
  "ws-7232cfdda8e3bd906a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:3–4",
    "text": "To receive instruction in good judgment, righteousness, justice, and fairness;\nTo give the inexperienced sound judgment, and the young knowledge and foresight."
  },
  "ws-724ae794f12fca940e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:23–24",
    "text": "A discerning person keeps knowledge private; the heart of fools proclaims foolishness.\nDiligent hands come to rule; laziness leads to forced labor."
  },
  "ws-72c6b7163f135b931f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 27:9–12",
    "text": "Do not hide your face from me or turn your servant away in anger. You have been my help; do not abandon or forsake me, God of my deliverance.\nThough my father and mother leave me, the Eternal will take me in.\nTeach me your way, Eternal One; guide me along a level path because of those who watch for my downfall.\nDo not hand me over to the will of my adversaries, for false witnesses have risen against me, breathing violence."
  },
  "ws-72f44c9620496ca49b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 35:5–8",
    "text": "May they be like chaff in the wind, driven away by the messenger of the Eternal.\nMay their way be dark and slippery, with the messenger of the Eternal pursuing them.\nFor without cause they hid their net in a pit for me; without cause they dug a trap for my life.\nMay disaster come upon them unawares; may the net they hid catch them, and may they fall into that very disaster."
  },
  "ws-7318fd8b02104c24e3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 1:1–3",
    "text": "The words of Kohelet (the Gatherer), son of David, king in Jerusalem.\nHevel (vapor, fleeting breath) upon hevel, says Kohelet. Hevel upon hevel; everything is hevel.\nWhat lasting gain do people find in all the work they do under the sun?"
  },
  "ws-73580a96b439be6b43": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 1:1–4",
    "text": "Happy are those who have never followed the counsel of the wicked, stood on the path of those who do wrong, or joined the company of scoffers.\nTheir delight is in the Torah (teaching) of the Eternal One; they meditate on that teaching day and night.\nThey are like trees planted beside streams of water, yielding fruit in season, their leaves never withering. Whatever they do flourishes.\nThe wicked are different: they are chaff blown away by the ruach (wind)."
  },
  "ws-736ea3a11e370b3ea4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:53–56",
    "text": "Fierce anger grips me because of the wicked who abandon your Torah.\nYour statutes have become songs for me wherever I live as a stranger.\nI remember your name in the night, YHWH, and keep your Torah.\nThis has come to me because I have safeguarded your precepts."
  },
  "ws-73814194609b319887": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:17–18",
    "text": "Bread acquired through deceit tastes sweet, but afterward the mouth fills with gravel.\nPlans take shape through good counsel; wage war only with careful strategy."
  },
  "ws-73cef794f26bd82e3d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:4–6",
    "text": "A time to weep and a time to laugh; a time to mourn and a time to dance.\nA time to scatter stones and a time to gather stones; a time to embrace and a time to refrain from embracing.\nA time to seek and a time to lose; a time to keep and a time to throw away."
  },
  "ws-73e938001f7c2a356b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:25–26",
    "text": "A rash declaration that something is sacred can become a trap, when one considers the vow only afterward.\nA wise king winnows out the wicked and drives the threshing wheel over them."
  },
  "ws-73fbabdbf9996d687e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:7–8",
    "text": "A fool's mouth is their ruin; their lips are a trap for their nefesh (life).\nA gossip's words are delicious morsels that descend into the innermost parts of the body."
  },
  "ws-7432046bac19b3ebec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:13–16",
    "text": "They quickly forgot what God had done and did not wait for divine guidance.\nThey gave in to craving in the wilderness and tested God in the desert.\nGod gave them what they asked for, yet sent wasting sickness into their beings.\nIn the camp they grew jealous of Moses and of Aaron, consecrated to YHWH."
  },
  "ws-7454f6a9deee097341": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:21–22",
    "text": "Showing favoritism is wrong, yet for a piece of bread a person may commit wrongdoing.\nA person with a greedy eye hurries toward wealth, unaware that want awaits them."
  },
  "ws-7483387f87b48affd0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 10:1–3",
    "text": "Dead flies make a perfumer's oil stink and ferment. A little folly can outweigh wisdom and honor.\nThe heart of the wise inclines to the right, the heart of a fool to the left.\nEven as fools walk down the road, they lack understanding, announcing to everyone that they are foolish."
  },
  "ws-74ed72d019ce8d905c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:33–34",
    "text": "A little sleep, a little dozing, a little folding of the hands to rest,\nand poverty will come upon you like a traveler, scarcity like an armed person."
  },
  "ws-74f5a8f4e8133021d5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 4:13–15",
    "text": "Better a poor and wise young person than an old and foolish king who no longer knows how to heed a warning.\nFor the young person emerged from prison to rule, though born poor within the kingdom.\nI saw all the living who walk under the sun rally around the young successor who would take the king's place."
  },
  "ws-7564367891ca82760f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:19–20",
    "text": "True righteousness leads to life; anyone who chases evil moves toward their own death.\nCrooked hearts are abhorrent to Adonai, but people of integrity in their ways are God's delight."
  },
  "ws-75a567042a52a8e356": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:27",
    "text": "Do not turn to the right or left; keep your foot away from harm."
  },
  "ws-75a6d47dd852c1c340": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:13–16",
    "text": "Before the brightness of God's presence the clouds swept past, bringing hail and burning coals.\nThe Eternal thundered in the heavens; the Most High gave voice, with hail and burning coals.\nGod sent out arrows and scattered them; lightning flashed in abundance and threw them into confusion.\nThe beds of the waters appeared; the foundations of the world lay exposed at Your rebuke, Eternal, at the blast of the breath of Your nostrils."
  },
  "ws-75c7170a7f288883aa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 79:1–4",
    "text": "A psalm of Asaph. God, nations have entered Your inheritance, defiled Your holy sanctuary, and turned Jerusalem into ruins.\nThey have given the bodies of Your servants as food to the birds of the heavens, the flesh of Your faithful ones to the wild animals of the earth.\nThey have poured out their blood like water around Jerusalem, and there is no one to bury them.\nWe have become a reproach to our neighbors, mocked and derided by those around us."
  },
  "ws-764167264c75124abf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 103:17–20",
    "text": "But the chesed (steadfast love) of the Eternal is from eternity to eternity for those who stand in awe of God, and God's justice extends to their children's children,\nto those who keep God's brit (covenant) and remember to practice God's precepts.\nThe Eternal has established a throne in the heavens, and God's sovereignty rules over everything.\nBless the Eternal, divine messengers, mighty in strength, carrying out God's word and listening for its voice."
  },
  "ws-765b1f933c9970efdd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:5–6",
    "text": "Let the wise listen and learn more; let those with understanding acquire good counsel.\nTo understand a proverb and its figurative language, the words of the wise and their riddles."
  },
  "ws-7681fe81f790b4434d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:1–3",
    "text": "For everything there is a season, and a fitting time for every purpose under the heavens.\nA time to be born and a time to die; a time to plant and a time to uproot what was planted.\nA time to kill and a time to heal; a time to tear down and a time to build."
  },
  "ws-768524d7c0f1abcf7f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 9:16–18",
    "text": "I said, wisdom is better than strength, yet the wisdom of the poor is despised and their words go unheard.\nThe words of the wise spoken in quiet are heard more readily than the shouting of a ruler among fools.\nWisdom is better than weapons of war, but one wrongdoer can destroy much goodness."
  },
  "ws-76ecf2bdc2bc3b08fd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 88:9–12",
    "text": "You have set my acquaintances far from me and made me abhorrent to them. I am shut in and cannot go out.\nMy eyes grow dim with suffering; I call to You, Eternal One, every day. I spread out my hands toward You.\nWill You perform wonders for the dead? Will the shades rise and thank You? Selah.\nWill Your chesed (steadfast love) be told in the grave, Your emunah (faithfulness) in the place of destruction?"
  },
  "ws-778e67227c2c55de2f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:31–32",
    "text": "playing in the world's inhabited spaces and delighting in humankind.\nNow, children, listen to me; happy are those who keep to my ways."
  },
  "ws-7814a075911b65ab28": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 44:9–12",
    "text": "In God we have boasted all day, and we will thank Your name forever. Selah.\nYet You have rejected us and humiliated us, and You no longer go out with our armies.\nYou turn us back before the enemy, and those who hate us plunder us.\nYou hand us over like sheep for slaughter and scatter us among the nations."
  },
  "ws-7821882b7cc96e65b1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:29–30",
    "text": "Do not say, “I will do to them what they did to me; I will repay them for their deeds.”\nI passed by the field of a lazy person, the vineyard of someone lacking discernment."
  },
  "ws-783037532503dda94e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:17–20",
    "text": "I will live and recount the deeds of Yah; I will not die.\nYah has disciplined me severely and has not handed me over to death.\nOpen for me the gates of righteousness; I will enter and give thanks to Yah.\nThis is the gate of YHWH; those who act justly will enter through it."
  },
  "ws-786b2dba561f24a6bc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 77:9–12",
    "text": "Has God's chesed (steadfast love) come to an end forever? Has the promise ceased for every generation?\nHas God forgotten to show grace, or in anger shut up rachamim (compassion)? Selah.\nAnd I said, “This is my sorrow: that the right hand of the Most High has changed” (the Hebrew is uncertain).\nI will remember the deeds of Yah; I will remember Your wonders from long ago."
  },
  "ws-78f9c3a1c5d0c53c0c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 86:13–16",
    "text": "For Your chesed (steadfast love) toward me is great; You have rescued my nefesh (living self) from the depths of Sheol (realm of the dead).\nGod, arrogant people have risen against me, a company of ruthless people seek my life, and they have not set You before them.\nBut You, Adonai, are a God of compassion and grace, slow to anger, abundant in chesed (steadfast love) and truth.\nTurn toward me and show me grace; give Your strength to Your servant, and save the child of the woman who serves You."
  },
  "ws-791226c03d29e3413f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:5–8",
    "text": "Our ancestors trusted in You; they trusted, and You rescued them.\nThey cried to You and escaped; they trusted in You and were not put to shame.\nBut I am a worm, hardly human, scorned by people and despised by the crowd.\nEveryone who sees me mocks me, curls their lips and shakes their head."
  },
  "ws-7933e6a4d2f1dea2da": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:61–64",
    "text": "The cords of the wicked have entangled me; I have not forgotten your Torah.\nAt midnight I rise to thank you for your just judgments.\nI am a companion to all who live in awe of you and keep your precepts.\nYour chesed, YHWH, fills the earth; teach me your statutes."
  },
  "ws-793fe4fd894873e6b3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 84:13",
    "text": "Eternal One of heavenly hosts, happy are those who trust in You."
  },
  "ws-79422bfb1199c7dc4e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 12:5–8",
    "text": "Those who say, 'With our tongues we will prevail. Our lips are our own; who has authority over us?'\n'Because the poor are plundered and the needy groan, I will rise now,' says the Eternal One. 'I will place them in the safety they long for.'\nThe words of the Eternal One are pure words, like silver refined in an earthen furnace, purified seven times.\nYou, Eternal One, will guard them; You will protect us from this generation forever."
  },
  "ws-796c72e5452764edbb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:5–6",
    "text": "They might drink and forget what has been decreed, overturning the rights of all those who suffer.\nGive strong drink to the dying and wine to those bitter in nefesh (soul)."
  },
  "ws-79843b2a855eccb8df": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 79:13",
    "text": "But we are Your people, the flock You tend. We will thank You forever; generation after generation we will tell of Your praise."
  },
  "ws-799436a393b0bb4ce7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 60:13–14",
    "text": "Give us help against the adversary, for human deliverance is empty.\nWith God we will act courageously, and God will trample our adversaries."
  },
  "ws-799ed35ec05bfdc384": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:1–2",
    "text": "Do not envy people who do harm or long to join them.\nTheir hearts devise violence, and their lips speak of trouble."
  },
  "ws-79a1772b54a58535e5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:27–28",
    "text": "Eating too much honey is not good, nor is searching out one's own glory (the Hebrew here is uncertain).\nA city breached and without a wall: a person who cannot restrain their ruach (spirit)."
  },
  "ws-79a24ebc5313a620d2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:9–10",
    "text": "Whoever walks with integrity walks securely; whoever distorts their path will be found out.\nA wink of the eye causes grief; a fool's chatter ends in ruin."
  },
  "ws-79ff0d0631765bae3c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:1–2",
    "text": "Do not boast about tomorrow, because you do not know what a day may bring forth.\nLet someone else praise you, a stranger rather than your own lips."
  },
  "ws-7a0e85e5c13ad3391f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:1–2",
    "text": "Those who isolate themselves pursue their own desires and rail against sound judgment.\nFools take no pleasure in understanding; they delight in revealing their own thoughts."
  },
  "ws-7a1b52e6ca65147693": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 8:7–9",
    "text": "For people do not know what will be. Who can tell them how it will happen?\nNo one has power over the ruach (breath, wind, spirit) to hold it back, nor authority over the day of death. There is no release from war, and wickedness cannot rescue those who practice it.\nI saw all this and gave my heart to every deed done under the sun, in times when one person has power over another to their harm."
  },
  "ws-7a370a72c704476955": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 103:13–16",
    "text": "As a parent has compassion for children, so the Eternal has compassion for those who stand in awe of God.\nFor God knows how we are formed, remembering that we are dust.\nA mortal's days are like grass; like a flower of the field, a person blossoms.\nA ruach (wind) passes over the flower, and it is gone; its place no longer recognizes it."
  },
  "ws-7a7079fd68b3c58f49": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 51:9–12",
    "text": "Purify me with hyssop and I will be clean; wash me and I will be whiter than snow.\nLet me hear gladness and joy; let the bones You crushed rejoice.\nHide Your face from my sins and wipe away all my wrongdoing.\nCreate a pure heart in me, God, and renew a steadfast ruach (spirit) within me."
  },
  "ws-7a8108ee8d91bc9196": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:25–26",
    "text": "Before the mountains were sunk into place, before the hills, I was brought forth,\nbefore God made the earth and its open spaces or the first dust of the world."
  },
  "ws-7a856e403e590bd07a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 72:13–16",
    "text": "He takes pity on the weak and the needy; he saves the lives of the needy.\nHe redeems their lives from oppression and violence, and their blood is precious in his eyes.\nMay he live, and may gold from Sheba be given to him. May people always pray for him and bless him throughout the day.\nMay grain abound in the land, even on mountain peaks. May its fruit rustle like Lebanon; may people flourish from the cities like the grass of the earth."
  },
  "ws-7ac8a653680f98be5c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 71:5–8",
    "text": "For You are my hope, Adonai, Eternal One, my trust since my youth.\nUpon You I have leaned from the womb; You brought me forth from my mother's body. My praise is always of You.\nI have become a wonder to many, but You are my strong refuge.\nMay my mouth be filled with Your praise, Your splendor all day long."
  },
  "ws-7b558efcb43bf4e4df": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 55:21–24",
    "text": "They raise their hands against those at peace with them; they violate their brit (covenant).\nTheir speech is smoother than butter, yet war is in their heart. Their words are softer than oil, yet they are drawn swords.\nCast your burden upon the Eternal, who will sustain you. God will never allow the righteous to be shaken.\nBut You, God, will bring them down to the pit of destruction. People of bloodshed and deceit will not live half their days. As for me, I trust in You."
  },
  "ws-7b8fa1a9fb219e4cb2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:21–22",
    "text": "My child, never let sound judgment and foresight slip from your sight; keep them close.\nThey will be life for your nefesh and grace for your neck."
  },
  "ws-7bbaa211cb5d8cefab": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:11–12",
    "text": "Her husband's heart trusts her, and he will lack no gain.\nShe brings him good rather than harm all the days of her life."
  },
  "ws-7c0f36093f372ef6ad": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:29–30",
    "text": "Patience shows great understanding; a short temper exalts folly.\nA tranquil heart gives life to the body; envy rots the bones."
  },
  "ws-7c16cfc07b633dd5f1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:33–34",
    "text": "The curse of Adonai rests on the house of the wicked, but God blesses the home of the righteous.\nGod mocks the mockers but gives grace to the humble."
  },
  "ws-7c5102936f4f448bd3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 55:9–12",
    "text": "I would hurry to a place of refuge from the raging wind and storm.\nConfuse, Adonai (Divine Sovereign), divide their speech, for I have seen violence and conflict in the city.\nDay and night these circle her walls, and wrongdoing and misery are within her.\nDestruction is in her midst; oppression and deceit never leave her public square."
  },
  "ws-7c89882fc1e8b9fb04": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 4:1–3",
    "text": "Again I saw all the acts of oppression committed under the sun. Look at the tears of the oppressed: no one comforts them. Power rests in the hands of their oppressors, and no one comforts them.\nI considered those who are already dead more fortunate than those who are still alive.\nAnd better off than either are those who have never existed, who have never seen the evil deeds done under the sun."
  },
  "ws-7cb3f8af1888d7003f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:19–20",
    "text": "Such are the paths of anyone who pursues dishonest gain: it takes the life of the person who possesses it.\nWisdom cries aloud in the streets; she raises her voice in the public squares."
  },
  "ws-7ce1ea2fb0ac20f058": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 11:1–3",
    "text": "Send your bread out upon the waters, for after many days you will find it again.\nGive a share to seven, even to eight, for you do not know what trouble may come upon the earth.\nWhen clouds are full of rain, they pour it out on the earth. Whether a tree falls south or north, where it falls, there it will lie."
  },
  "ws-7cf04a8035a3da8774": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 92:13–16",
    "text": "A righteous person flourishes like a date palm, grows tall like a cedar in Lebanon.\nPlanted in the house of the Eternal, they blossom in the courtyards of our God.\nThey still bear fruit in old age, full of sap and fresh growth.\nThey proclaim that the Eternal is upright, my rock, in whom there is no injustice."
  },
  "ws-7d07ff81c3927bbf48": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:27–28",
    "text": "Awe of Adonai lengthens life, while the years of the wicked are shortened.\nThe expectations of righteous people bring joy, but the hopes of the wicked vanish."
  },
  "ws-7d37f837574a967d67": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 148:9–12",
    "text": "Mountains and all hills, fruit trees and all cedars,\nWild animals and all livestock, crawling creatures and winged birds,\nKings of the earth and all peoples, leaders and all judges of the earth,\nYoung men and young women, elders together with children."
  },
  "ws-7d4252326fc0bf322e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 96:5–8",
    "text": "For all the gods of the peoples are idols, while the Eternal made the heavens.\nSplendor and majesty are in God's presence; strength and beauty are in God's sanctuary.\nAscribe to the Eternal, families of peoples, ascribe to the Eternal glory and strength.\nAscribe to the Eternal the glory of God's name; carry an offering and enter God's courtyards."
  },
  "ws-7d6bb8ce267f2a11ca": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 92:1–4",
    "text": "A psalm, a song for Shabbat (the Sabbath).\nIt is good to thank the Eternal, to make music to your name, Most High.\nTo proclaim your chesed (steadfast love) in the morning and your faithfulness in the nights,\non the ten-stringed instrument and the harp, with the resonant sound of the lyre."
  },
  "ws-7e0ff0fefd20a29ec2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 143:5–8",
    "text": "I remember days long past; I meditate on all you have done, reflecting on the work of your hands.\nI spread my hands toward you; my soul thirsts for you like parched land. Selah.\nAnswer me quickly, YHWH; my spirit is spent. Do not hide your face from me, or I will resemble those who descend into the pit.\nLet me hear your chesed in the morning, for I trust in you. Show me the path I should walk, for I lift my nefesh toward you."
  },
  "ws-7e2c0af6836c77570e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:5–6",
    "text": "Her feet descend toward death; her steps lead down to Sheol.\nShe does not weigh the path of life; her tracks wander and she does not know it."
  },
  "ws-7e5f548afa843e333e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:25–28",
    "text": "God turned their enemies' hearts to hate the people and scheme against God's servants.\nGod sent Moses, a servant, and Aaron, whom God had chosen.\nThey performed divine signs among them and wonders in the land of Ham.\nGod sent darkness, and darkness fell; they did not defy God's word."
  },
  "ws-7edf648dd4062c7f4e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:33–34",
    "text": "Listen to instruction and grow wise; do not neglect it.\nHappy is the person who listens to me, watching at my doors day after day, waiting by the posts of my entrance."
  },
  "ws-7f647af716deba10ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:141–144",
    "text": "I am young and held in contempt; I have not forgotten your precepts.\nYour justice is justice forever, and your Torah is truth.\nDistress and anguish have found me; your mitzvot are my delight.\nYour testimonies are just forever; give me understanding so I may live."
  },
  "ws-7f7f1d965a17cc26dc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:25–26",
    "text": "Let your father and mother rejoice; let the one who bore you exult.\nMy child, give me your heart, and let your eyes keep to my ways."
  },
  "ws-7fd8fd4ffc049fbc08": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:1–2",
    "text": "My child, pay attention to my wisdom; incline your ear to my understanding,\nso that you may preserve foresight and your lips may guard knowledge."
  },
  "ws-80352347474d078322": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:117–120",
    "text": "Sustain me so I may be rescued, and I will continually attend to your statutes.\nYou reject all who stray from your statutes, for their deceit is falsehood.\nYou remove all the wicked of the earth like dross; therefore I love your testimonies.\nMy flesh trembles in dread of you, and I stand in awe of your judgments."
  },
  "ws-808fd071a4858b1d05": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:13–14",
    "text": "My child, eat honey, for it is good; honey from the comb is sweet to your taste.\nKnow that wisdom is just as good for your nefesh (living self). If you find it, you have a future, and your hope will endure."
  },
  "ws-809a848e30ba9c0c40": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 76:9–12",
    "text": "From the heavens You made judgment heard; the earth feared and grew still,\nwhen God rose to bring justice and save all the humble of the earth. Selah.\nFor human fury will give thanks to You; You will gird Yourself with the remnant of fury.\nMake vows to the Eternal your God and fulfill them; let everyone surrounding God bring a gift to the One who inspires awe."
  },
  "ws-809f1f0b3db6806c2a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:17–20",
    "text": "God sent a man ahead of them: Joseph, sold into slavery.\nHis feet were hurt by chains; his nefesh, his very life, was held in iron.\nUntil the time his prediction came true, the word of YHWH tested him.\nThe king sent for him and released him; the ruler of peoples set him free."
  },
  "ws-80eb9f42dc4ada5c4f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 26:1–4",
    "text": "Of David. Judge me, Eternal One, for I have walked with integrity; I have trusted in the Eternal without wavering.\nExamine me, Eternal One, and put me to the test; refine my innermost feelings and my heart.\nYour chesed (steadfast love) is before my eyes, and I walk in your truth.\nI have not sat with deceptive people, and I will not join those who conceal their intentions."
  },
  "ws-8104cc3e52472f367a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:25–26",
    "text": "Ants are a people without great strength, yet they prepare their food in summer.\nHyraxes are a people without great power, yet they make their homes in rock."
  },
  "ws-8105b9a2950bc0df65": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 74:9–12",
    "text": "We no longer see our signs. There is no prophet left, and no one among us knows how long this will last.\nHow long, God, will the adversary taunt? Will the enemy revile Your name forever?\nWhy do You hold back Your hand, Your right hand? Take it from Your bosom and put an end to this!\nYet God is my Sovereign from ancient times, bringing deliverance in the midst of the earth."
  },
  "ws-814c7b8d785691ebaf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:29",
    "text": "Have you seen someone skilled in their work? They will stand before kings, rather than before obscure people."
  },
  "ws-8174600f9511ab4a9b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 5:7–9",
    "text": "If you see the poor oppressed and justice and tzedek (justice) stolen in a province, do not be surprised by the matter: one high official is watched by a higher one, and there are still higher officials over them.\nThe produce of the land benefits everyone; even a king depends on a cultivated field.\nThose who love money will never be satisfied with money. Those who love abundance will never be satisfied with their income. This, too, is hevel (vapor, fleeting breath)."
  },
  "ws-8195868969786c128b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 19:9–12",
    "text": "The instructions of the Eternal are upright, bringing joy to the heart; the mitzvah (commandment) of the Eternal is clear, giving light to the eyes.\nAwe of the Eternal is pure and endures forever; the judgments of the Eternal are true, righteous altogether.\nThey are more desirable than gold, than an abundance of fine gold, and sweeter than honey dripping from the comb.\nThrough them, too, Your servant is warned; keeping them brings great reward."
  },
  "ws-819d819f2972e439b1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 59:5–8",
    "text": "Through no fault of mine, they rush to take their positions. Wake up, meet me, and see!\nYou, Eternal One, God of heavenly hosts, God of Israel, wake up to reckon with all the nations; show no grace to those who betray and do wrong. Selah.\nThey return at evening, growling like dogs and circling the city.\nLook, their mouths pour forth words; swords are on their lips. They ask, “Who hears us?”"
  },
  "ws-81a2f18f22292d9d3f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:1–4",
    "text": "A tefillah (prayer) of one who is suffering, when overwhelmed and pouring out their complaint before the Eternal.\nEternal One, hear my prayer; let my cry for help reach You.\nDo not hide Your presence from me on the day of my distress. Turn Your ear to me; on the day I call, answer me quickly.\nFor my days vanish like smoke, and my bones are scorched as if in a fire."
  },
  "ws-8228c27872e9150a5b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 74:1–4",
    "text": "A maskil (reflective song) of Asaph. Why, God, have You rejected us forever? Why does Your anger smoke against the flock You tend?\nRemember Your congregation, which You acquired long ago, the tribe of Your inheritance that You redeemed; Mount Zion, where You have dwelt.\nLift Your steps toward the enduring ruins, toward all the harm the enemy has done in the sanctuary.\nYour adversaries roared in the midst of Your place of assembly; they planted their own signs as standards."
  },
  "ws-822f6c2408e853f297": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:33–36",
    "text": "I will confront their rebellion with a rod and their wrongdoing with blows.\nYet I will not withdraw my chesed (steadfast love) from him or betray my emunah (faithfulness).\nI will not violate my brit (covenant) or change what has come from my lips.\nOnce and for all, I have sworn by my holiness; I will not lie to David."
  },
  "ws-8292e4a66bac4c33ab": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:13–14",
    "text": "Take the garment of someone who guarantees a stranger's debt; hold it in pledge for an unfamiliar woman.\nA loud blessing shouted to a neighbor at dawn may be counted as a curse."
  },
  "ws-82e2abbfed88fd9b56": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 34:13–16",
    "text": "Who desires life and loves the prospect of many days in which to see good?\nGuard your tongue from evil and your lips from deceitful speech.\nTurn away from evil and do good; seek shalom (peace) and pursue it.\nThe eyes of the Eternal are upon the righteous and God's ears are open to their cries."
  },
  "ws-830715f15693193a7f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:17–18",
    "text": "Correct your child, and they will give you rest and bring delight to your nefesh (living self).\nWhere there is no chazon (vision), a people cast off restraint; fortunate is the one who keeps Torah (instruction)."
  },
  "ws-8307e709e1774f0f03": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 145:17–20",
    "text": "YHWH is just in all God's ways and loving in all God's deeds.\nYHWH is near to all who call, to everyone who calls out in truth.\nGod fulfills the desires of those who live in awe, hears their cry and saves them.\nYHWH guards all who love God, and will bring all the wicked to an end."
  },
  "ws-8336e81aed8ea6d9ae": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:23–24",
    "text": "Acquire truth and never sell it; acquire wisdom, discipline and understanding.\nThe father of a righteous child will rejoice greatly; a parent who brings forth a wise child will delight in them."
  },
  "ws-8340869b078a991456": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 39:1–4",
    "text": "For the music leader, for Jeduthun. A psalm of David.\nI said, “I will guard my ways so I do not do wrong with my tongue; I will keep my mouth muzzled while the wicked are before me.”\nI was speechless in silence. I kept quiet, even from speaking good, and my pain grew worse.\nMy heart grew hot within me; as I reflected, a fire burned. Then I spoke with my tongue:"
  },
  "ws-837efd57bf5b69c226": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:5–8",
    "text": "From the narrow place I called to Yah; Yah answered me with spaciousness.\nYHWH is with me; I will not fear. What can a human being do to me?\nYHWH is with me among those who help me; I will look upon those who hate me.\nIt is better to take refuge in YHWH than to trust in human beings."
  },
  "ws-838966115f3c7fffa6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 48:9–12",
    "text": "What we have heard we have now seen in the city of the Eternal of heavenly hosts, the city of our God. God will establish her forever. Selah.\nGod, we contemplate Your chesed (steadfast love) within Your sanctuary.\nLike Your name, God, Your praise reaches the ends of the earth; Your right hand is filled with righteousness.\nMay Mount Zion rejoice and the daughters of Judah exult because of Your judgments."
  },
  "ws-83a28ea140f460707f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 51:17–20",
    "text": "Adonai (Divine Sovereign), open my lips, and my mouth will declare Your praise.\nFor You do not desire sacrifice, or I would give it; You take no pleasure in burnt offerings.\nThe sacrifices of God are a broken ruach (spirit); a broken and crushed heart, God, You will not despise.\nIn Your favor, do good to Zion; rebuild the walls of Jerusalem."
  },
  "ws-83cfdcd560583e3a49": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 31:25",
    "text": "Be strong, and let your hearts take courage, all you who hope in the Eternal."
  },
  "ws-84539df6cc7711452d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:17–20",
    "text": "Be generous to your servant, so I can live and keep your word.\nUncover my eyes so I may see wonders in your Torah.\nI am a ger, a stranger on earth; do not hide your mitzvot from me.\nMy nefesh, my whole being, is worn out with constant longing for your judgments."
  },
  "ws-847cf1c074b2563094": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:45–48",
    "text": "God remembered the covenant with them and relented out of abundant chesed, steadfast love.\nGod moved all their captors to show them compassion.\nRescue us, YHWH our God, and gather us from the nations, so we can thank your holy name and celebrate your praise.\nBlessed is YHWH, God of Israel, from eternity to eternity; let all the people say Amen. Hallelu-Yah!"
  },
  "ws-84a94e73bdfc73f053": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 125:1–4",
    "text": "A song of ascents. Those who trust in YHWH are like Mount Zion, unshaken, enduring forever.\nMountains surround Jerusalem, and YHWH surrounds God's people, from now and forever.\nThe rod of wickedness will not remain over the land allotted to the righteous, lest the righteous themselves reach out to do wrong.\nDo good, YHWH, to the good and to those whose hearts are upright."
  },
  "ws-84b33b777d073c3513": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:31–32",
    "text": "Oppressing the poor insults their Maker; honoring God means showing compassion to those in need.\nThe wicked are cast down by their own harm; the righteous find refuge even in death."
  },
  "ws-84be50527707cfad8f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:137–140",
    "text": "You are righteous, YHWH, and your judgments are upright.\nYou have established your testimonies in righteousness and deep faithfulness.\nMy zeal consumes me, for my adversaries have forgotten your words.\nYour promise is thoroughly refined, and your servant loves it."
  },
  "ws-8514452d983bf0dc74": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 71:21–24",
    "text": "May You increase my greatness and turn to comfort me.\nI, too, will thank You with the harp for Your faithfulness, my God; I will sing to You with the lyre, Holy One of Israel.\nMy lips will rejoice when I sing to You, and my nefesh (living self), which You have redeemed.\nMy tongue, too, will speak of Your righteousness all day long, for those who sought my harm have been disgraced and put to shame."
  },
  "ws-853d43ee204f1da515": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 132:13–16",
    "text": "YHWH has chosen Zion, desired it as a dwelling place:\n“This is my resting place forever; here I will dwell, for I have desired it.\nI will bless its provisions abundantly; I will satisfy its poor with bread.\nI will clothe its priests in salvation; its faithful ones will sing for joy."
  },
  "ws-8582d54fa02f4358c0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 12:7–9",
    "text": "Then the dust returns to the earth as it was, and the ruach (breath, wind, spirit) returns to God who gave it.\nHevel (vapor, fleeting breath) upon hevel, says Kohelet. Everything is hevel.\nBesides being wise, Kohelet also taught the people knowledge. He weighed, examined, and arranged many proverbs."
  },
  "ws-865e41f694f043fde7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:10–12",
    "text": "I have seen the task that God has given human beings to struggle with.\nGod has made everything beautiful in its own time and placed a sense of eternity in human hearts. Yet people cannot grasp the work God has done from beginning to end.\nI know that nothing is better for them than to rejoice and do good during their lives."
  },
  "ws-8667ddc74fafc2b1a9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 12:1–4",
    "text": "For the leader, on the sheminit (a musical term). A psalm of David.\nHelp, Eternal One, for the faithful have vanished; people of integrity have disappeared from humanity.\nPeople speak falsehood to each other; they speak with flattering lips and divided hearts.\nMay the Eternal One cut off all flattering lips and every boastful tongue,"
  },
  "ws-86b26373c4960d7277": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 10:4–6",
    "text": "If a ruler's temper rises against you, do not abandon your place, for calm can put great offenses to rest.\nThere is a wrong I have seen under the sun, like an error issuing from someone in power:\nFolly is placed in lofty positions, while the wealthy sit in lowly ones."
  },
  "ws-86b4b210f2b47e73ad": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 83:13–16",
    "text": "those who said, “Let us take for ourselves the dwelling places of God.”\nMy God, make them like swirling dust, like straw before the wind.\nAs fire burns a forest and flame sets mountains ablaze,\nso pursue them with Your tempest and terrify them with Your storm."
  },
  "ws-87342ba9257da6f241": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 44:21–24",
    "text": "If we had forgotten the name of our God and spread out our hands to a foreign god,\nwould God not discover this? For God knows the secrets of the heart.\nYet for Your sake we are killed all day long; we are regarded as sheep for slaughter.\nWake up! Why do You sleep, Adonai (Divine Sovereign)? Rise up; do not reject us forever."
  },
  "ws-87a47095e8d20bc8f3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 141:1–4",
    "text": "A psalm of David. YHWH, I call to you; hurry to help me. Listen to my voice when I call.\nLet my tefillah, my prayer, rise before you as incense; let the lifting of my hands be an evening offering.\nSet a guard over my mouth, YHWH; keep watch at the door of my lips.\nDo not let my heart incline toward evil, to join in wrongdoing with those who cause harm; may I never feast on their delicacies."
  },
  "ws-87a5c76d8e19a80f35": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:9–12",
    "text": "Eternal One, God of heavenly hosts, who is like You? Mighty Yah, Your emunah (faithfulness) surrounds You.\nYou rule the rising sea. When its waves surge, You calm them.\nYou crushed Rahav (the mythic sea monster) like a slain body; with Your strong arm You scattered Your enemies.\nThe heavens are Yours, and the earth is Yours. You established the world and all that fills it."
  },
  "ws-87df323bfc4960c9ec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 33:9–12",
    "text": "For God spoke and it came into being; God commanded and it stood.\nThe Eternal overturns the plans of nations and frustrates the intentions of peoples.\nThe counsel of the Eternal stands forever; the intentions of the divine heart endure from generation to generation.\nHappy is the nation whose God is the Eternal, the people chosen as God's own inheritance."
  },
  "ws-883bec7bc600a85bce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:19–20",
    "text": "Those who work their land will have enough food; those who pursue empty things will have enough poverty.\nA trustworthy person enjoys many blessings; whoever rushes to become rich will not escape consequences."
  },
  "ws-8880a6c31025b5bb24": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:23–24",
    "text": "Yirat Adonai (awe of the Divine) leads to life; one rests satisfied, undisturbed by harm.\nA lazy person buries a hand in the bowl and will not even bring it back to the mouth."
  },
  "ws-890dd0e128cc01560f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:11–12",
    "text": "For Wisdom is more precious than jewels; nothing you desire can compare with her.\nI, Wisdom, dwell with discernment, and I find knowledge of how to plan wisely."
  },
  "ws-89446585d944c4e45c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 65:1–4",
    "text": "For the music leader. A psalm of David, a song.\nTo You, God, silence is praise in Zion; to You vows will be fulfilled.\nYou who hear tefillah (prayer), all flesh will come to You.\nMy wrongs overwhelm me; our transgressions, You forgive."
  },
  "ws-899b5b7371fde14f1d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:31–32",
    "text": "An ear attentive to life-giving correction will dwell among the wise.\nThose who reject discipline despise their own nefesh (self); those who attend to correction acquire a discerning heart."
  },
  "ws-899e9c0bd1ff863986": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 74:17–20",
    "text": "You set all the boundaries of the earth; You formed summer and winter.\nRemember this: the enemy has reproached the Eternal, and a foolish people have reviled Your name.\nDo not hand the life of Your turtledove over to wild animals; do not forget forever the lives of Your afflicted ones.\nLook upon the brit (covenant), for the dark places of the earth are full of haunts of violence."
  },
  "ws-8a22cf9ed5a7a1f686": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:21–22",
    "text": "Charcoal feeds embers, wood feeds fire, and a quarrelsome person fans a dispute.\nA gossip's words are tempting morsels that sink deep into the belly."
  },
  "ws-8a248bb135461449ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:5–6",
    "text": "People who do evil do not understand justice; those who seek the Divine understand it fully.\nBetter a poor person who walks with integrity than a wealthy person whose paths are crooked."
  },
  "ws-8a6a61a9df8fad8fe0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:9–12",
    "text": "The descendants of Ephraim, armed with bows, turned back on the day of battle.\nThey did not keep God's brit (covenant) and refused to walk in God's Torah (teaching).\nThey forgot God's deeds and the wonders God had shown them.\nBefore their ancestors God did wonders in the land of Egypt, in the fields of Zoan."
  },
  "ws-8a80df757c6046c423": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 8:5–8",
    "text": "What are human beings that You remember them, mortal children that You attend to them?\nYou made them little less than divine, crowning them with honor and splendor.\nYou gave them dominion over the work of Your hands; You placed everything beneath their feet:\nAll sheep and cattle, even the wild creatures of the fields,"
  },
  "ws-8ad17ac49759fffa48": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:1–2",
    "text": "Snow in summer and rain at harvest are out of place; so is honor given to a fool.\nA bird flits, a swallow flies, and a curse without cause does not land."
  },
  "ws-8ae2fef3d0c1474a89": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 16:9–11",
    "text": "So my heart is glad and my whole being rejoices; even my flesh rests securely.\nFor You will not abandon my nefesh (life) to Sheol, or let Your faithful one see the pit.\nYou show me the path of life: fullness of joy in Your presence, delight at Your right hand forever."
  },
  "ws-8b5ed543c20970d60c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 9:4–6",
    "text": "For whoever is still connected to the living has hope; a living dog is better than a dead lion.\nThe living know that they will die, but the dead know nothing. They have no further reward, for their memory is forgotten.\nTheir love, their hatred, and their envy have already vanished. They will never again have a share in anything done under the sun."
  },
  "ws-8b90f5ad781016c089": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:27–28",
    "text": "A prostitute is a deep pit, and an unfamiliar woman a narrow well.\nShe lies in wait like a robber and increases the number of the treacherous among people."
  },
  "ws-8b9ef3dd1c3cd24d60": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:7–9",
    "text": "A time to tear and a time to sew; a time to be silent and a time to speak.\nA time to love and a time to hate; a time for war and a time for shalom (peace).\nWhat lasting gain do workers find in all their labor?"
  },
  "ws-8bb0759c11c13fac9a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:21–22",
    "text": "They teach you the reliability of truthful words, so you can bring back a truthful answer to those who sent you.\nDo not rob the poor because they are poor, or crush the needy at the city gate."
  },
  "ws-8bb5cd3e81d03136ec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 47:5–8",
    "text": "God chooses our inheritance for us, the pride of Jacob whom God loves. Selah.\nGod ascends with a teruah (joyful blast), the Eternal with the sound of the shofar (ram's horn).\nSing to God, sing! Sing to our Sovereign, sing!\nFor God is Sovereign of all the earth; sing a maskil (reflective song)."
  },
  "ws-8c0c96d6bce55c7029": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 59:17–18",
    "text": "But I will sing of Your strength, and in the morning I will cry out with joy about Your chesed (steadfast love), for You have been my stronghold and refuge on a day of distress.\nMy strength, I will sing to You, for God is my stronghold, the God of my chesed (steadfast love)."
  },
  "ws-8c148d2846298bc8d2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:7–8",
    "text": "Do not consider yourself wise in your own eyes. Hold Adonai in awe and turn away from harm.\nThis will bring healing to your body and nourishment to your bones."
  },
  "ws-8c4fe86dd24badd2f5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 115:17–18",
    "text": "The dead do not praise Yah, nor do those who descend into silence.\nWe will bless Yah from this moment and forever. Hallelu-Yah!"
  },
  "ws-8c866e0c1bc4678b9a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 97:1–4",
    "text": "The Eternal reigns! Let the earth rejoice; let the many islands be glad.\nCloud and thick darkness surround God; tzedek (justice) and right judgment are the foundation of God's throne.\nFire goes before God and burns up the surrounding enemies.\nGod's lightning lights up the world; the earth sees and trembles."
  },
  "ws-8cb9974ecb35f299c1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:29–32",
    "text": "The righteous will inherit the land and dwell on it forever.\nThe mouth of the righteous speaks chokhmah (wisdom), and their tongue speaks justice.\nThe Torah (teaching) of their God is in their heart; their steps do not falter.\nThe wicked watch the righteous and seek to kill them."
  },
  "ws-8d5200f4720087e57e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 41:1–4",
    "text": "For the music leader. A psalm of David.\nHappy is the person who considers the needs of the poor; on a day of trouble the Eternal will rescue them.\nThe Eternal will protect them and sustain their life. May they be blessed in the land; do not hand them over to the desires of their enemies.\nThe Eternal will support them on their sickbed. You transform their bed of suffering during their illness."
  },
  "ws-8d567b866523582c61": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:33–36",
    "text": "For they embittered his ruach, his spirit, and he spoke rashly.\nThey did not destroy the peoples whom YHWH had told them to destroy.\nThey mingled among the nations and learned their practices.\nThey served their idols, which became a trap for them."
  },
  "ws-8de38840539341ce9a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 20:9–10",
    "text": "They have bowed and fallen; we have risen and stand firm.\nEternal, save! May the Sovereign answer us on the day we call."
  },
  "ws-8e42e7b8225cce2720": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 24:1–4",
    "text": "A psalm of David. The earth and everything in it belong to the Eternal, the world and all who dwell in it.\nFor God founded it upon the seas and established it upon the rivers.\nWho may ascend the mountain of the Eternal? Who may stand in God's holy place?\nOne with clean hands and a pure heart, who has not invoked My life falsely or sworn deceitfully. [The Hebrew shifts to the first person here.]"
  },
  "ws-8e6ef86e9767a0d059": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:25–26",
    "text": "Adonai tears down the house of the proud and secures the widow's boundary.\nHarmful intentions are abhorrent to Adonai; gracious words are pure."
  },
  "ws-8f2a0b250c6c786a36": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:9–10",
    "text": "A thorn in the hand of a drunken person: a proverb in the mouth of fools.\nLike an archer who wounds everyone is someone who hires fools or random passersby."
  },
  "ws-8f374297a6aae5175c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 140:9–12",
    "text": "Do not grant the desires of the wicked, YHWH; do not let their plans succeed, lest they exalt themselves. Selah.\nAs for the heads of those who surround me, may the harm their lips utter cover them.\nMay burning coals fall on them; may they be cast into fire, into pits from which they cannot rise.\nMay slanderers find no footing in the land; may disaster hunt down violent people and drive them away."
  },
  "ws-8f9893211813ce6038": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:129–132",
    "text": "Your testimonies are wonders; therefore my nefesh safeguards them.\nThe opening of your words gives light and brings understanding to the inexperienced.\nI opened my mouth and drew breath, for I longed for your mitzvot.\nTurn toward me and be gracious to me, as is right for those who love your name."
  },
  "ws-8fa4e70bf6d4759a9f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:15–16",
    "text": "She is more precious than jewels; nothing you desire compares with her.\nLength of days is in her right hand; in her left are wealth and honor."
  },
  "ws-8fe9d47826ed4c7eca": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 10:7–9",
    "text": "I have seen slaves riding horses and nobles walking on the ground like slaves.\nWhoever digs a pit may fall into it; whoever breaks through a wall may be bitten by a snake.\nThose who quarry stones may be hurt by them; those who split wood may be endangered by it."
  },
  "ws-90412b76d5f5404639": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:15–16",
    "text": "My child, if your heart grows wise, my own heart will rejoice.\nMy innermost being will exult when your lips speak upright words."
  },
  "ws-908e75b30d15c64b95": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:3–4",
    "text": "A whip for the horse, a bridle for the donkey, and a rod for the backs of fools.\nDo not answer a fool on their own foolish terms, or you will become like them."
  },
  "ws-90b98cd2845c77bf01": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 51:1–4",
    "text": "For the music leader. A psalm of David,\nwhen Nathan the prophet came to him, after David had gone to Bathsheba.\nShow me grace, God, according to Your chesed (steadfast love); in the abundance of Your rachamim (compassion), wipe away my transgressions.\nWash me thoroughly of my wrongdoing and cleanse me of my sin."
  },
  "ws-90cdc59dc7f78c61f2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:25–26",
    "text": "Do not fear sudden terror or the devastation that comes upon the wicked.\nFor Adonai will be your confidence and will keep your foot from being caught."
  },
  "ws-912e853a03d8c46d64": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:3–4",
    "text": "A house is built through chokhmah (wisdom) and made firm through understanding.\nThrough knowledge its rooms are filled with every kind of precious and pleasing treasure."
  },
  "ws-913952afeb361f0407": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:23–24",
    "text": "I was established from the remotest past, at the beginning, before the earth existed.\nWhen there were no depths, I was born, when there were no springs heavy with water."
  },
  "ws-915b73b9703b93b866": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 130:1–4",
    "text": "A song of ascents. From the depths I call to you, YHWH.\nAdonai, hear my voice. Let your ears be attentive to my pleas for mercy.\nIf you kept a record of wrongdoing, Yah, Adonai, who could stand?\nWith you is forgiveness, so that we may stand in awe of you."
  },
  "ws-916f67a2a50ae90ede": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 114:1–4",
    "text": "When Israel left Egypt, the house of Jacob left a people speaking a foreign language,\nJudah became God's sanctuary, Israel became God's domain.\nThe sea saw and fled; the Jordan turned backward.\nThe mountains danced like rams, the hills like young sheep."
  },
  "ws-9181807003845aa23a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:77–80",
    "text": "May your compassion reach me so I can live, for your Torah is my delight.\nMay the arrogant be ashamed for wronging me with lies; I will meditate on your precepts.\nMay those who live in awe of you turn toward me, those who know your testimonies.\nMay my heart be whole in your statutes, so I will not be ashamed."
  },
  "ws-9183bbed40a8012ae4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 85:5–8",
    "text": "Restore us, God of our deliverance, and put an end to Your anger with us.\nWill You be angry with us forever, prolonging Your anger from generation to generation?\nWill You not turn and give us life again, so Your people may rejoice in You?\nShow us Your chesed (steadfast love), Eternal One, and grant us Your deliverance."
  },
  "ws-9188203d5a178b8024": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:28–29",
    "text": "My nefesh (living self) continued seeking what I could not find. I found one man among a thousand, but I found no woman among all these.\nOnly this I found: God made human beings upright, yet they have sought out many schemes."
  },
  "ws-91941b62a2ed340cf9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:57–60",
    "text": "They turned back and betrayed God like their ancestors; they turned aside like an unreliable bow.\nThey angered God with their high places and provoked divine jealousy with carved idols.\nGod heard and grew angry, deeply rejecting Israel.\nGod abandoned the dwelling at Shiloh, the tent pitched among human beings."
  },
  "ws-91da85a76ce6cfeb26": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:25–26",
    "text": "When the storm has passed, the wicked are gone; the righteous stand as an enduring foundation.\nLike vinegar to the teeth or smoke to the eyes, so is a lazy messenger to those who send them."
  },
  "ws-92004ef5074ed9e986": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 9:13–16",
    "text": "For the One who calls bloodshed to account remembers the victims and does not forget the cry of the oppressed.\nBe gracious to me, Eternal One; see my suffering at the hands of those who hate me, You who lift me from the gates of death.\nThen I can tell all Your praises in the gates of Daughter Zion, rejoicing in Your deliverance.\nNations sank into the pit they had made; their feet were caught in the net they had hidden."
  },
  "ws-926617e040bf295b3b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:13–16",
    "text": "Kings of armies flee, they flee, and the woman at home divides the spoils.\nThough you lie between the sheepfolds, a dove's wings are covered with silver, and its feathers with shimmering gold.\nWhen Shaddai (the Almighty) scattered kings there, snow fell on Zalmon.\nA mountain of God is Mount Bashan; a mountain of many peaks is Mount Bashan."
  },
  "ws-926f2db65a65db2077": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:1–2",
    "text": "A wise woman builds her household; Folly tears hers down with her own hands.\nThose who walk uprightly stand in awe of Adonai; those whose paths are crooked hold God in contempt."
  },
  "ws-92c4f115ce1e6c5936": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 6:9–11",
    "text": "Go away from me, all who cause harm, for the Eternal One has heard the sound of my weeping.\nThe Eternal One has heard my plea; the Eternal One receives my prayer.\nAll my enemies will be ashamed and deeply shaken; they will turn back, suddenly disgraced."
  },
  "ws-92d1817ca5d748ebe1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:23–24",
    "text": "A wise heart guides the mouth and deepens the learning expressed on its lips.\nGracious words are honey from the comb, sweet to the nefesh (self) and healing to the bones."
  },
  "ws-92d885ba0c3af6b06e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:37–40",
    "text": "Their hearts were not steadfast with God; they were not faithful to God's brit (covenant).\nBut God is rachum (compassionate), forgiving wrongdoing and not destroying. Again and again God turns back anger and does not awaken the full fury.\nGod remembered that they were flesh, a ruach (breath, wind) that passes and does not return.\nHow often they rebelled against God in the wilderness, grieving the Divine in the desert!"
  },
  "ws-92db2bd72109e475f6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 82:5–8",
    "text": "They know nothing and understand nothing; they walk about in darkness, and all the foundations of the earth are shaken.\nI said, “You are elohim (divine beings), all of you children of the Most High.”\nYet you will die like mortals and fall like any of the rulers.\nRise up, God, judge the earth, for all the nations are Your inheritance."
  },
  "ws-9316b2f8a77114ddc5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 99:1–4",
    "text": "The Eternal reigns; let the peoples tremble! The One enthroned above the cherubim makes the earth shake.\nThe Eternal is great in Zion, exalted above all peoples.\nLet them praise your great, awe-inspiring name; holy is the Eternal.\nThe strength of the Sovereign loves justice. You have established fairness; you have brought right judgment and tzedakah (righteousness) to Jacob."
  },
  "ws-9347e0ac23d49cc597": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:5–6",
    "text": "Will you fix your eyes on wealth? It is gone. It grows wings and flies into the heavens like an eagle.\nDo not eat the bread of someone with a stingy eye or crave their delicacies."
  },
  "ws-93a9d8969ff5ca03f0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 23:1–4",
    "text": "A psalm of David. The Eternal is my shepherd; I lack nothing.\nGod lets me rest in grassy meadows and leads me beside resting waters.\nGod restores my nefesh (soul) and guides me along paths of righteousness for the sake of God's name.\nEven when I walk through a valley of deepest darkness, I fear no evil, because You are with me; Your rod and Your staff comfort me."
  },
  "ws-93b1485636db1c4b15": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 40:1–4",
    "text": "For the music leader. A psalm of David.\nI waited and waited for the Eternal, who bent toward me and heard my cry for help.\nGod lifted me from the roaring pit, from the muddy depths, set my feet on a rock, and made my steps firm.\nGod put a new song in my mouth, praise to our God. Many will see, stand in awe, and trust in the Eternal."
  },
  "ws-93bbd9388afd79771c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:3–4",
    "text": "if you call out for binah (understanding) and raise your voice for insight,\nif you seek her like silver and search for her like hidden treasure,"
  },
  "ws-93cac8bc92f81eb2ef": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:41–44",
    "text": "You make my enemies turn their backs to me; I destroy those who hate me.\nThey cry for help, but no one saves them; they cry to the Eternal, but God does not answer.\nI grind them like dust in the wind; I empty them out like mud from the streets.\nYou rescue me from the quarrels of a people; You make me head of nations. A people I did not know serves me."
  },
  "ws-93d595d6333560fa64": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 62:1–4",
    "text": "For the music leader, according to Jeduthun. A psalm of David.\nOnly toward God is my nefesh (living self) silent; from God comes my deliverance.\nGod alone is my rock, my deliverance, my stronghold; I will not be greatly shaken.\nHow long will you all attack a person, battering them like a leaning wall, a tottering fence?"
  },
  "ws-94122a55e18f8b1196": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:23–24",
    "text": "The fields of the poor yield plentiful food, yet injustice can sweep it away.\nThose who spare the rod hate their children; those who love their children diligently discipline them."
  },
  "ws-944e2cf302c41d8981": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:97–100",
    "text": "How I love your Torah! All day it is my meditation.\nYour mitzvah makes me wiser than my enemies, for it is mine forever.\nI have gained more understanding than all my teachers, for your testimonies are my meditation.\nI gain more discernment than elders, for I safeguard your precepts."
  },
  "ws-952ad4e4c85db9b648": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:27–28",
    "text": "Those who give to the poor will lack nothing; those who close their eyes to them will receive many curses.\nWhen wrongdoers rise to power, people hide; when they perish, the righteous increase."
  },
  "ws-9550c1b5ff8e9a4240": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:11–12",
    "text": "Grow wise, my child, and gladden my heart, so I can answer anyone who taunts me.\nA prudent person sees danger and takes shelter; the inexperienced keep going and suffer for it."
  },
  "ws-95531d245bb530f170": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:19–20",
    "text": "The path of an eagle in the sky, the path of a snake on rock, the path of a ship in the heart of the sea, and the path of a man with a young woman.\nSuch is the way of a woman committing adultery: she eats, wipes her mouth, and says, “I have done nothing wrong.”"
  },
  "ws-957be6d0f302b93659": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 135:1–4",
    "text": "Hallelu-Yah! Praise the name of YHWH; praise, servants of YHWH!\nYou who stand in YHWH’s house, in the courtyards of our God’s house.\nHallelu-Yah, for YHWH is good; make music to God's name, for it is lovely.\nYah chose Jacob, Israel as a treasured possession."
  },
  "ws-957e1458311e30701a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:5–6",
    "text": "Remove wrongdoing from the presence of the king, and the throne will stand firm in justice.\nDo not put yourself forward before the king or stand in the place of the powerful."
  },
  "ws-9581d7c1b949eb48c6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:69–72",
    "text": "The arrogant smear me with lies; with my whole heart I safeguard your precepts.\nTheir hearts are thick and insensitive; I delight in your Torah.\nIt was good for me to suffer, so I could learn your statutes.\nThe Torah spoken by you is worth more to me than thousands in gold and silver."
  },
  "ws-95b019c24144d40dda": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:37–40",
    "text": "They sow fields, plant vineyards, and gather the produce of their harvest.\nGod blesses them, and they increase greatly; their livestock does not diminish.\nThen their numbers dwindle and they are brought low by oppression, suffering, and grief.\nGod pours contempt on nobles and makes them wander through a trackless waste."
  },
  "ws-95c9dd2ec0d1982d11": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 81:1–4",
    "text": "For the music leader, according to the Gittit. Of Asaph.\nSing joyfully to God our strength; shout for joy to the God of Jacob.\nLift up a song and sound the tambourine, the sweet lyre with the harp.\nSound the shofar (ram's horn) at the new moon, at the full moon for our festival day."
  },
  "ws-95cf567ed004dbbc22": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:21–22",
    "text": "Whoever pampers an enslaved person from youth will find them claiming a privileged position in the end (the Hebrew is uncertain).\nA person quick to anger provokes quarrels; someone given to fury commits many wrongs."
  },
  "ws-95ec5d7fdea54002d7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:3–4",
    "text": "Bind them around your fingers; inscribe them on the tablet of your heart.\nSay to Chochmah (Wisdom), “You are my sister,” and call Binah (Understanding) your closest kin,"
  },
  "ws-95f90b0e39bb1f69e4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 9:17–20",
    "text": "The Eternal One is known through the justice God enacts; the wicked are trapped by their own deeds. Higayon. Selah.\nThe wicked return to Sheol (the realm of the dead), all nations that forget God.\nFor the needy will not be forgotten forever; the hope of the poor will not perish for all time.\nRise, Eternal One; do not let mortals prevail. Let the nations be judged before You."
  },
  "ws-95fa7d4e17023ab25a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:13–14",
    "text": "A joyful heart brightens the face; a sorrowful heart crushes the spirit.\nA discerning heart seeks knowledge; the mouths of fools feed on folly."
  },
  "ws-95fe891624238af534": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 59:13–16",
    "text": "For the sin of their mouths, the words of their lips, may they be caught in their pride, in the curses and lies they speak.\nConsume them in anger, consume them until they are no more; let them know that God rules over Jacob to the ends of the earth. Selah.\nThey return at evening, growling like dogs and circling the city.\nThey roam in search of food; if they are not satisfied, they spend the night hungry."
  },
  "ws-96132040e36e473ea0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 6:4–6",
    "text": "For it comes as hevel (vapor, fleeting breath) and departs in darkness; its name is covered in darkness.\nIt neither sees the sun nor knows anything, yet it has more rest than the other.\nEven if a person lived a thousand years twice over without experiencing goodness, does everyone not go to the same place?"
  },
  "ws-961a3844bf2eb6dd68": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:1–2",
    "text": "Better a poor person who walks with integrity than someone whose speech is crooked and who is foolish.\nDesire without knowledge is not good; rushing ahead leads one astray."
  },
  "ws-961be381908d2f04e5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 49:1–4",
    "text": "For the music leader. A psalm of the children of Korach.\nHear this, all peoples; listen, all who inhabit the world.\nPeople of humble origin and of high standing, rich and poor together.\nMy mouth will speak words of wisdom, and my heart's reflection will bring understanding."
  },
  "ws-96204e467037990c67": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:25–28",
    "text": "I have become an object of scorn to them; they see me and shake their heads.\nHelp me, YHWH my God; rescue me in keeping with your steadfast love.\nLet them know this is your hand, that you, YHWH, have done it.\nLet them curse, but you bless; may they rise only to be put to shame, while your servant rejoices."
  },
  "ws-9635a36e82068040ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 58:9–12",
    "text": "May they be like a snail that melts away as it moves, like a stillborn child who never saw the sun.\nBefore your pots can feel the heat of the thornbush, God will sweep it away, whether green or burning.\nThe righteous will rejoice when they see justice repaid; they will wash their feet in the blood of the wicked.\nPeople will say, “Surely there is a reward for the righteous; surely there is a God who judges on earth.”"
  },
  "ws-96b93f4df85c686663": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 10:19–20",
    "text": "Bread is made for laughter, wine gladdens life, and money answers everything.\nDo not curse the king even in your thoughts, or curse the rich in your bedroom. A bird of the sky may carry your voice, and a winged creature may repeat the words."
  },
  "ws-96bbd3b4b9fe2e21d8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:17–18",
    "text": "Those who show compassion to the poor lend to Adonai, who will repay their good deed.\nDiscipline your child while there is hope, yet do not set your heart on their death."
  },
  "ws-96f69362db05b92e60": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:17–18",
    "text": "The first to state a case seems right, until the other party comes and examines it.\nCasting lots can end disputes and separate powerful opponents."
  },
  "ws-971dbbe429cc06951a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:27–28",
    "text": "Whoever digs a pit will fall into it; a stone someone rolls will roll back on them.\nA lying tongue hates those it crushes, and a flattering mouth brings ruin."
  },
  "ws-973111ec1f6e250cf4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 30:13",
    "text": "so that my whole being may sing to you and never fall silent. Eternal One, my God, I will thank you forever."
  },
  "ws-9752783fdeffaf5389": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 117:1–2",
    "text": "Praise YHWH, all nations; celebrate God, all peoples.\nFor God's chesed, steadfast love, is strong over us, and YHWH's faithfulness endures forever. Hallelu-Yah!"
  },
  "ws-976543e4dd4ec99357": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:57–60",
    "text": "YHWH is my portion; I have resolved to keep your words.\nWith my whole heart I seek your favor; be gracious to me according to your promise.\nI considered my ways and turned my feet back toward your testimonies.\nI hurried without delay to keep your mitzvot."
  },
  "ws-97a67df9b8d709b8e5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:41–43",
    "text": "But God lifts the needy out of poverty and makes their families flourish like flocks.\nThe upright see this and rejoice; injustice closes its mouth.\nLet whoever is wise attend to these things and contemplate the acts of chesed of YHWH."
  },
  "ws-97a752f8e9a536ede7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 45:5–8",
    "text": "In your splendor, ride forth and prevail for truth, humility, and tzedek (justice); may your right hand teach you wondrous deeds.\nYour arrows are sharp; peoples fall beneath you, struck in the hearts of the king's enemies.\nYour throne, given by God, endures forever and ever; the scepter of your kingdom is a scepter of justice.\nYou love righteousness and hate wrongdoing. Therefore God, your God, has anointed you with oil of joy above your companions."
  },
  "ws-983456cd406071446a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:49–51",
    "text": "You rescue me from my enemies; You lift me above those who rise against me; You deliver me from a violent man.\nTherefore I thank You among the nations, Eternal, and sing to Your name.\nGod brings great deliverance to the king and shows chesed (steadfast love) to the anointed one, to David and his descendants forever."
  },
  "ws-9890bc44b319ae34ef": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 127:1–4",
    "text": "A song of ascents, of Solomon. Unless YHWH builds the house, its builders labor in vain; unless YHWH guards the city, the watch stays awake in vain.\nIt is useless to rise early, sit up late, and eat the bread of anxious toil; God gives sleep to those God loves.\nChildren are an inheritance from YHWH; the fruit of the womb is a gift.\nChildren born in one's youth are like arrows in a warrior’s hand."
  },
  "ws-9899c509e81ff78a66": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:29–32",
    "text": "God turned their waters into blood and killed their fish.\nTheir land swarmed with frogs, even in the rooms of their kings.\nGod spoke, and swarms came, with lice throughout their territory.\nGod sent hail for their rain, and flaming fire across their land."
  },
  "ws-98a0bdb25f4c19d93d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 27:13–14",
    "text": "If only I had not trusted that I would see the Eternal's goodness in the land of the living…\nHope in the Eternal. Be strong; let your heart take courage. Hope in the Eternal."
  },
  "ws-99009a3d3f2ef3a4fa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:29–30",
    "text": "So it is with one who sleeps with a neighbor's wife; anyone who touches her will not escape consequences.\nPeople do not despise a thief who steals to satisfy their hunger."
  },
  "ws-9935f7ca1753ef9749": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:21–22",
    "text": "Trouble pursues those who do wrong; goodness rewards the righteous.\nA good person leaves an inheritance to grandchildren; a sinner's wealth is stored up for the righteous."
  },
  "ws-9937ea2fb5eca2702d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 8:16–17",
    "text": "When I devoted my heart to knowing wisdom and seeing the activity that takes place on earth, where people's eyes see no sleep by day or night,\nI saw all the work of God, and that people cannot discover the work being done under the sun. However hard they labor to understand it, they will not discover it. Even if the wise claim to know, they cannot fully discover it."
  },
  "ws-998bcd202c8a1ff59d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:15–16",
    "text": "That is why I came out to meet you; I searched eagerly for your face and found you!\nI spread coverings on my bed, patterned fabrics of Egyptian linen."
  },
  "ws-99b1d9adc45735bb1c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 129:5–8",
    "text": "May all who hate Zion be ashamed and turn back.\nMay they be like grass on rooftops, which dries before it can be pulled up.\nIt never fills a reaper's hand or the arms of someone gathering sheaves.\nPassersby do not say, “YHWH's blessing upon you; we bless you in YHWH's name.”"
  },
  "ws-99b5ab4fc6337c938f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:13–14",
    "text": "A foolish son brings calamity to his father, and a wife's quarrels are an incessant drip.\nA house and wealth are a family inheritance; a discerning wife comes from Adonai."
  },
  "ws-9a34c8185a0422d866": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 81:9–12",
    "text": "Hear, my people, and I will testify to you. Israel, if only you would listen to me!\nLet there be no strange god among you; do not bow down to a foreign god.\nI am the Eternal, your God, who brought you up out of the land of Egypt. Open your mouth wide, and I will fill it.\nBut my people did not listen to my voice, and Israel did not consent to me."
  },
  "ws-9a3d3614d306b91974": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:11–12",
    "text": "and poverty will come upon you like a prowler, and need like an armed intruder.\nA scoundrel, a person of wrongdoing, goes about speaking deceitfully,"
  },
  "ws-9a4b7eee51672fb118": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:1–4",
    "text": "A maskil (reflective song) of Asaph. Listen, my people, to my Torah (teaching); incline your ears to the words of my mouth.\nI will open my mouth with a parable; I will utter riddles from long ago,\nthings we have heard and come to know, things our ancestors told us.\nWe will not hide them from their children; we will tell the next generation of the praises of the Eternal, God's strength, and the wonders God has done."
  },
  "ws-9a4d3b32f8ba2acbd7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 50:1–4",
    "text": "A psalm of Asaph. The Mighty One, God, the Eternal speaks, summoning the earth from sunrise to sunset.\nFrom Zion, the perfection of beauty, God shines forth.\nOur God comes and will not be silent. Fire consumes before the Divine, and a fierce storm rages all around.\nGod calls to the heavens above and to the earth, to judge God's people."
  },
  "ws-9aa1b1e6d75c346ac7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:1–4",
    "text": "A maskil (reflective song) of Ethan the Ezrahite.\nI will sing forever of the Eternal's acts of chesed (steadfast love); with my mouth I will make Your emunah (faithfulness) known from generation to generation.\nFor I have said that the world is built through chesed: in the heavens You establish Your emunah.\nI have made a brit (covenant) with my chosen one. I have sworn an oath to David, my servant."
  },
  "ws-9ad7c30e81f0804b53": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:23–24",
    "text": "Hard work brings a surplus; mere talk leads to want.\nThe crown of the wise is their wealth; the foolishness of fools is just folly."
  },
  "ws-9afbee84d4e947d595": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 82:1–4",
    "text": "A psalm of Asaph. God stands in the divine assembly; among the gods, God brings judgment.\nHow long will you judge unjustly and show favor to the wicked? Selah.\nDefend the weak and the orphan; uphold the rights of the poor and destitute.\nRescue the weak and needy; deliver them from the hand of the wicked."
  },
  "ws-9b00edb8fa50cd0e44": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:13–16",
    "text": "God split the sea and brought them through, making the waters stand like a wall.\nGod led them by a cloud during the day and by the light of fire throughout the night.\nGod split rocks in the wilderness and gave them abundant water from the depths.\nGod brought streams out of the rock, sending waters down like rivers."
  },
  "ws-9b27f7b0bc6f4d06d7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:4–6",
    "text": "I undertook great projects: I built houses for myself and planted vineyards.\nI made gardens and orchards and planted every kind of fruit tree in them.\nI made pools of water to irrigate groves of growing trees."
  },
  "ws-9b61a7c3d51ce0279d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 35:1–4",
    "text": "Of David. Eternal One, contend with those who contend with me; fight those who fight me.\nTake up a shield and a buckler, and rise to my aid.\nDraw the spear and bar the way of those who pursue me. Say to my nefesh (living self), “I am your deliverance.”\nMay those who seek my life be disgraced and humiliated; may those who plan my harm turn back in shame."
  },
  "ws-9b6c29e107cea5e4ac": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:13–14",
    "text": "Folly is a loud, foolish woman who understands nothing.\nShe sits at the entrance to her house, on a seat at the city's high places,"
  },
  "ws-9b88016c5b620b25d7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:9–10",
    "text": "When someone turns their ear away from hearing Torah, even their prayer becomes abhorrent.\nWhoever leads upright people down an evil path will fall into their own pit; those with integrity will inherit good."
  },
  "ws-9b8a92090ab1d2f934": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 139:9–12",
    "text": "If I lift up the wings of dawn and settle beyond the farthest sea,\nEven there your hand will guide me, your right hand will hold me.\nIf I say, “Surely darkness will cover me, and the light around me will turn to night,”\nEven darkness is not dark to you; night shines like day, darkness and light are alike to you."
  },
  "ws-9c02db2984ab5f15ee": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:7–8",
    "text": "For they are calculating inwardly. ‘Eat and drink,’ they tell you, but their heart is not with you.\nYou will vomit up the morsel you ate and have wasted your pleasant words."
  },
  "ws-9c6dd621e37d26f675": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:19–20",
    "text": "A hot-tempered person pays the penalty; if you rescue them, you will have to do so again.\nListen to advice and accept musar (ethical discipline), so you may become wise in the years ahead."
  },
  "ws-9c83ca694acb362a59": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 35:21–24",
    "text": "They gape at me and say, “Aha, aha! Our own eyes have seen it!”\nYou have seen, Eternal One. Do not remain silent; Adonai, do not be far from me.\nWake up and rise to my defense, my God and Sovereign, to plead my cause.\nJudge me according to Your tzedek (righteousness), Eternal One, my God; do not let them rejoice over me."
  },
  "ws-9cbb67782543bb2a8b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:19–20",
    "text": "Adonai founded the earth through chochmah (wisdom) and established the heavens through understanding.\nBy God's knowledge the depths broke open, and the skies drip with dew."
  },
  "ws-9d3fa8be9c34d9bbdd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:9–12",
    "text": "The covenant made with Abraham and the oath sworn to Isaac.\nGod established it as a law for Jacob, an enduring covenant for Israel.\nSaying, “I will give you the land of Canaan, the territory of your inheritance.”\nWhen they were few in number, a small group living there as foreigners,"
  },
  "ws-9d446d954cb8649e60": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 96:1–4",
    "text": "Sing to the Eternal a new song; sing to the Eternal, all the earth.\nSing to the Eternal, bless God's name; announce God's deliverance from day to day.\nTell of God's glory among the nations, of God's wonders among all peoples.\nThe Eternal is great and greatly praised, awe-inspiring beyond all gods."
  },
  "ws-9d8b05498f9dbc9f06": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 132:9–12",
    "text": "May your priests wear righteousness, and may your faithful ones sing with joy.\nFor the sake of your servant David, do not turn away your anointed one.\nYHWH swore to David a true oath that will not be revoked: “From your own descendants I will place someone on your throne.\nIf your children keep my brit, covenant, and my testimony that I will teach them, their children too will sit on your throne forever.”"
  },
  "ws-9d8f2a307e5232f0a9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:9–10",
    "text": "When a wise person takes a fool to court, there is rage and laughter, but no peace.\nPeople bent on bloodshed hate those with integrity; upright people seek to protect their life (the Hebrew can also mean seek their life)."
  },
  "ws-9dd9e522a8e510b3b8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:1–2",
    "text": "People arrange their thoughts in their hearts; the answer of the tongue comes from Adonai.\nAll their ways seem pure in people's own eyes, yet Adonai weighs their inner spirits."
  },
  "ws-9df1821dff6e763061": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 134:1–3",
    "text": "A song of ascents. Bless YHWH, all you servants of YHWH who stand in God's house through the nights.\nRaise your hands toward the sanctuary and bless YHWH.\nMay YHWH, maker of heaven and earth, bless you from Zion."
  },
  "ws-9e0c03ba46ff1f2c19": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 135:5–8",
    "text": "I know that YHWH is great, our sovereign above all gods.\nEverything YHWH desires, God does, in the heavens and on earth, in the seas and all the depths.\nGod raises clouds from the ends of the earth, makes lightning for the rain, and brings wind from the storehouses.\nGod struck Egypt’s firstborn, both human and animal."
  },
  "ws-9e8a64808ddb526e4a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 122:9",
    "text": "For the sake of the house of YHWH our God, I will seek your welfare."
  },
  "ws-9ebf7c0cb8a8f6bac2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:21–22",
    "text": "Many are the plans in the human heart; the counsel of Adonai endures.\nA person's appeal lies in their chesed (faithful kindness); better a poor person than a liar."
  },
  "ws-9ebfa69d29401f8061": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:21–22",
    "text": "No calamity befalls the righteous; wrongdoers are filled with trouble.\nFalse speech is abhorrent to Adonai; those who act faithfully find divine favor."
  },
  "ws-9f3384e495b35d82cb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 44:25–27",
    "text": "Why do You hide Your face and forget our suffering and oppression?\nFor our nefesh (living self) sinks to the dust; our bodies cling to the ground.\nRise to our aid and redeem us for the sake of Your chesed (steadfast love)."
  },
  "ws-9f5439cd200a82f8cf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:19–20",
    "text": "Water reflects one face to another; a person's heart reflects another person's heart.\nSheol and Abaddon (the realms of death and destruction) are never satisfied, nor are human eyes."
  },
  "ws-9f5e9bb246cd53e6f6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:13–14",
    "text": "Answering before listening is foolish and brings shame.\nA person's ruach (spirit) can sustain them through illness; who can carry a crushed spirit?"
  },
  "ws-9fd932473566ccbb59": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:3–4",
    "text": "The lips of a woman outside your covenant drip honey, and her speech is smoother than oil.\nYet her end is bitter as wormwood, sharp as a double-edged sword."
  },
  "ws-9ff150f3e82bd5f491": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 61:9",
    "text": "Then I will sing to Your name forever, fulfilling my vows day after day."
  },
  "ws-a000f73507af956d31": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 56:9–12",
    "text": "You have counted my wanderings. Put my tears in Your flask; are they not in Your book?\nThen my enemies will turn back on the day I call. This I know: God is for me.\nIn God I praise the word; in the Eternal I praise the word.\nIn God I trust; I will not fear. What can human beings do to me?"
  },
  "ws-a0cb1dd5a29a75f1f5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:15–16",
    "text": "Therefore calamity will come suddenly; in a moment they will break beyond healing.\nThere are six things Adonai hates, seven that God finds abhorrent:"
  },
  "ws-a0d0938df5efa989e7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:89–92",
    "text": "Forever, YHWH, your word stands firm in the heavens.\nYour emunah, faithfulness, endures from generation to generation; you established the earth, and it stands.\nThey stand to this day according to your judgments, for everything serves you.\nHad your Torah not been my delight, I would have perished in my suffering."
  },
  "ws-a0e1d1892ebc8a0347": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 51:5–8",
    "text": "For I know my transgressions, and my sin is always before me.\nAgainst You, You alone, I have sinned and done what is evil in Your sight, so that You are right when You speak and blameless when You judge.\nLook, I was brought forth in wrongdoing, and in sin my mother conceived me.\nLook, You desire truth in the innermost places; within what is hidden, You teach me chokhmah (wisdom)."
  },
  "ws-a11ab8ebae68cb6551": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:1–2",
    "text": "Words of Lemuel, a king, an oracle his mother taught him.\nWhat, my son? What, child of my womb? What, child of my vows?"
  },
  "ws-a12078755ac21c4dfa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 49:17–20",
    "text": "Do not be afraid when someone becomes wealthy, when the splendor of their house increases.\nFor when they die, they will take nothing with them; their splendor will not follow them down.\nThough they bless themselves during their lifetime, and people praise you when you prosper,\nthey will join the generation of their ancestors, who will never again see light."
  },
  "ws-a1223df4dd710b7584": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:17–18",
    "text": "Constant pursuit of pleasure leads to poverty; a love of wine and oil brings no wealth.\nThe wicked become a ransom for the righteous, and the treacherous take the place of the upright."
  },
  "ws-a143ed60cb3ac5a834": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 50:17–20",
    "text": "You hate discipline and throw my words behind you.\nWhen you see a thief, you join them, and you share in the company of those who commit adultery.\nYou let your mouth loose for evil, and your tongue binds itself to deception.\nYou sit and speak against your sibling; you slander the child of your own mother."
  },
  "ws-a156193d7e9b3fa20c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 3:1–4",
    "text": "A psalm of David, when he fled from his son Absalom.\nEternal One, how numerous my enemies have become! So many rise against me.\nMany say about me, 'There is no rescue for him in God.' Selah.\nBut You, Eternal One, are a shield around me, my glory and the One who lifts my head."
  },
  "ws-a15c83220a14eb0a5e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 115:5–8",
    "text": "They have mouths that cannot speak, eyes that cannot see.\nThey have ears that cannot hear, noses that cannot smell.\nTheir hands cannot touch; their feet cannot walk; their throats make no sound.\nMay their makers become like them, and all who place their trust in them."
  },
  "ws-a1d3357f3fa6f7fc61": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:25–26",
    "text": "When their voice sounds gracious, do not trust them, for their heart holds seven abominations.\nHatred may be concealed by deceit; the evil will be exposed in the assembly."
  },
  "ws-a2415992fa1d4af55c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 110:5–7",
    "text": "The Divine is at your right hand and shatters kings on the day of anger.\nGod judges among the nations, filling the land with bodies, crushing heads across a vast land.\nHe drinks from the stream along the road; therefore he lifts his head."
  },
  "ws-a24d862fc587cf67ec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:3–4",
    "text": "A person's own folly distorts their path, yet their heart rages against Adonai.\nWealth brings many friends; a poor person is separated from their companion."
  },
  "ws-a2d790855de76ba9be": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:13–16",
    "text": "With my lips I have recounted all the judgments spoken by you.\nI have rejoiced in the path of your testimonies as in great wealth.\nI will meditate on your precepts and pay attention to your paths.\nI will delight in your statutes; I will remember your word."
  },
  "ws-a32bc17d29bf2dc05c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:19–20",
    "text": "She reaches out her hands to the distaff, and her palms hold the spindle.\nShe opens her palm to the poor and stretches out her hands to the needy."
  },
  "ws-a345f5736ab7e964cc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 44:1–4",
    "text": "For the music leader. A maskil (reflective song) of the children of Korach.\nGod, we heard with our own ears; our ancestors told us of the work You accomplished in their days, in times long ago.\nWith Your hand You dispossessed nations and planted our ancestors; You afflicted peoples and caused our ancestors to spread out.\nFor they did not inherit the land by their sword, nor did their own arm save them. It was Your right hand, Your arm, and the light of Your presence, because You favored them."
  },
  "ws-a391855dceffd389a2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:9–12",
    "text": "It is better to take refuge in YHWH than to trust in nobles.\nAll the nations surrounded me; in the name of YHWH I cut them off.\nThey surrounded me on every side; in the name of YHWH I cut them off.\nThey surrounded me like bees, but died out like a fire of thorns; in the name of YHWH I cut them off."
  },
  "ws-a3a01f34f73563287c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 5:13–15",
    "text": "That wealth is lost through some misfortune. The owner has a child, yet has nothing left in their hands.\nAs people emerge naked from their mother's womb, naked they leave as they came. They carry away nothing from their work that they can take in their hands.\nThis, too, is a grievous wrong: exactly as they came, they must leave. What gain is there in working for the wind?"
  },
  "ws-a3e600fce55a1c03eb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:3–4",
    "text": "The integrity of the upright guides them; the deceit of traitors destroys them.\nWealth offers no help on a day of wrath, but righteousness rescues from death."
  },
  "ws-a3fd3105e8289d5560": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:21–24",
    "text": "They forgot God, their deliverer, who had done great things in Egypt,\nWonders in the land of Ham and awe-inspiring deeds at the Sea of Reeds.\nGod spoke of destroying them, had not Moses, the chosen one, stood in the breach before God to turn destructive anger away.\nThey rejected the desirable land; they did not trust God's promise."
  },
  "ws-a42d5fab1cb0a109f2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 122:1–4",
    "text": "A song of ascents, of David. I rejoiced when people said to me, “Let’s go to YHWH’s house.”\nOur feet stood within your gates, Jerusalem.\nJerusalem, built as a city joined together as one.\nThere the tribes go up, the tribes of Yah, as a testimony for Israel, to give thanks to YHWH’s name."
  },
  "ws-a453323c02719716ec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:33–36",
    "text": "Kingdoms of the earth, sing to God; make music to Adonai (Divine Sovereign). Selah.\nTo the One who rides through the ancient highest heavens; listen, God sends forth a mighty voice.\nAscribe strength to God, whose majesty is over Israel and whose power is in the skies.\nAwe-inspiring are You, God, from Your sanctuaries. The God of Israel gives strength and power to the people. Blessed is God."
  },
  "ws-a45cde56b74ef77d49": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 50:9–12",
    "text": "I will take no bull from your house, nor goats from your pens.\nFor every animal of the forest is mine, the beasts upon a thousand hills.\nI know every bird of the mountains, and all the creatures of the field are with me.\nIf I were hungry, I would not tell you, for the world and everything in it are mine."
  },
  "ws-a48d7820c65cf2a8ed": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 3:22",
    "text": "I saw that there is nothing better than for people to rejoice in their own deeds, because that is their share. Who can bring them back to see what will happen after them?"
  },
  "ws-a4aae3a0efdc3a0223": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:15–16",
    "text": "Drink water from your own cistern and flowing water from your own well.\nShould your springs scatter outside, your streams of water through the streets?"
  },
  "ws-a4d5798921db88fc4d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:21–24",
    "text": "I have found David, my servant; with my holy oil I have anointed him.\nMy hand will remain firmly with him; my arm will strengthen him.\nNo enemy will outwit him, nor will a wrongdoer oppress him.\nI will crush his adversaries before him and strike those who hate him."
  },
  "ws-a4fe038fcfd71df32f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:23–24",
    "text": "A poor person speaks with pleading; a rich person answers harshly.\nA crowd of companions can lead to ruin; there is a friend who clings more closely than a sibling."
  },
  "ws-a52d3e39625f6d88f7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 136:9–12",
    "text": "The moon and stars to govern the night; God's chesed endures forever.\nWho struck Egypt’s firstborn; God's chesed endures forever.\nAnd brought Israel out from among them; God's chesed endures forever.\nWith a strong hand and an outstretched arm; God's chesed endures forever."
  },
  "ws-a54f416eb1e3f19fc0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:7–8",
    "text": "Yirat Adonai (awe of the Divine) is the beginning of knowledge; fools despise wisdom and discipline.\nListen, my child, to your father's instruction, and do not abandon your mother's Torah (teaching)."
  },
  "ws-a59759e470c5ca29ee": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:11–12",
    "text": "Golden apples in crafted silver: a word spoken at the right moment.\nA golden earring, an ornament of fine gold: wise correction for an ear willing to listen."
  },
  "ws-a5a6b2db149f03057c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 56:1–4",
    "text": "For the music leader, to the tune of The Silent Dove of Faraway Places. A mikhtam (inscribed song) of David, when the Philistines seized him in Gath.\nShow me grace, God, for people pursue me; all day those who fight me oppress me.\nMy adversaries pursue me all day, for many fight against me arrogantly.\nOn the day I am afraid, I put my trust in You."
  },
  "ws-a5f5259d52617169ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:9–10",
    "text": "Who can say, ‘I have cleansed my heart; I am free of my wrongdoing’?\nOne weight for buying and another for selling, one measure and another: both are abhorrent to YHWH."
  },
  "ws-a614081b1a0bec83b2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:5–8",
    "text": "I will establish your descendants forever and build your throne for generation after generation. Selah.\nThe heavens thank You for Your wonders, Eternal One, and for Your faithfulness in the assembly of holy beings.\nFor who in the sky can be compared with the Eternal? Who among the heavenly beings resembles the Eternal?\nGod inspires great awe in the council of the holy ones, and reverence among all who surround the Divine."
  },
  "ws-a67b4f29dd153a3bd9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:9–10",
    "text": "Open your mouth, judge with tzedek (justice), and uphold the rights of the poor and needy.\nAn eshet chayil (woman of strength and capability), who can find? Her worth is far beyond precious jewels."
  },
  "ws-a6a94048d64b74c8b5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 140:1–4",
    "text": "For the leader, a psalm of David.\nRescue me, YHWH, from cruel people; guard me from those who act violently.\nThey devise harm in their hearts and stir up conflict all day long.\nThey sharpen their tongues like snakes; viper venom is beneath their lips. Selah."
  },
  "ws-a6d8c820efa30662bd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:17–20",
    "text": "For the arms of the wicked will be broken, but the Eternal sustains the righteous.\nThe Eternal knows the days of those who live with integrity, and their inheritance will endure forever.\nThey will not be put to shame in a time of trouble; in days of famine they will have enough.\nFor the wicked will perish, and the enemies of the Eternal will vanish like the richness of the pastures; they will vanish in smoke."
  },
  "ws-a71078ebf9ca5ef30d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 108:5–8",
    "text": "For your chesed, steadfast love, rises above the heavens, and your faithfulness reaches the skies.\nRise high above the heavens, God; let your glory fill the entire earth.\nSo that your beloved ones may be rescued, save with your right hand and answer me.\nGod has spoken in holiness: “I will rejoice, divide Shechem, and measure out the valley of Sukkot."
  },
  "ws-a759703ea9cd5c8851": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:25–28",
    "text": "My emunah (faithfulness) and my chesed (steadfast love) will be with him; in my name his horn (symbol of strength) will be lifted high.\nI will set his hand upon the sea and his right hand upon the rivers.\nHe will call to me, “You are my Parent (avi, father), my God, the rock of my deliverance.”\nI, too, will make him my firstborn, highest among the rulers of the earth."
  },
  "ws-a75de067498ec68ed3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 76:5–8",
    "text": "You are radiant, more majestic than mountains rich with prey.\nThe stouthearted were stripped of their spoils; they sank into sleep, and none of the warriors could find the strength of their hands.\nAt Your rebuke, God of Jacob, chariot and horse fell into a deep sleep.\nYou inspire awe, You alone. Who can stand before You when Your anger rises?"
  },
  "ws-a79eca4fcd83208119": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:25–28",
    "text": "Pour out Your anger upon them; let Your burning fury overtake them.\nMay their encampment become desolate; let no one dwell in their tents.\nFor they persecute those You have struck, and they talk of the pain of those You have wounded.\nAdd wrongdoing to their wrongdoing; let them not enter into Your righteousness."
  },
  "ws-a7e92e8cd6bf0949cc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 81:5–8",
    "text": "For this is a statute for Israel, a ruling of the God of Jacob.\nGod established it as a testimony in Joseph when God went out over the land of Egypt. I hear a language I did not know:\nI removed the burden from their shoulder; their hands were freed from the basket.\nIn distress you called and I rescued you. I answered you in the secret place of thunder; I tested you at the waters of Meribah. Selah."
  },
  "ws-a7e968ddcefe2d33ee": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:25–28",
    "text": "My nefesh clings to the dust; revive me according to your word.\nI recounted my ways, and you answered me; teach me your statutes.\nHelp me understand the path of your precepts, so I may meditate on your wonders.\nMy nefesh melts with sorrow; sustain me according to your word."
  },
  "ws-a80193a6a62859c514": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 102:13–16",
    "text": "But You, Eternal One, remain enthroned forever; the memory of You endures from generation to generation.\nYou will rise and show rachamim (compassion) for Zion, for it is time to show her grace. The appointed time has come.\nFor Your servants cherish her stones and feel tenderness for her dust.\nThe nations will stand in awe of the name of the Eternal, and all the rulers of the earth in awe of Your kavod (glory)."
  },
  "ws-a81df441dc1d4ba4e0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:1–4",
    "text": "Of David. Do not become angry over those who do harm; do not envy those who act unjustly.\nFor they will soon wither like grass and fade like green plants.\nTrust in the Eternal and do good; dwell in the land and cultivate emunah (faithfulness).\nFind delight in the Eternal, and God will give you the desires of your heart."
  },
  "ws-a833a5aa11c8ca67b2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 40:5–8",
    "text": "Happy is the person who places their trust in the Eternal and does not turn to the arrogant or those who stray into falsehood.\nYou have done so much, Eternal One, my God; Your wonders and Your plans for us are beyond comparison. If I declare and speak of them, they are too many to count.\nYou did not desire sacrifice or offerings of grain; You opened my ears. You did not ask for a burnt offering or a sin offering.\nThen I said, “Here I am. In the scroll of the book it is written about me.”"
  },
  "ws-a88c9471d0c8d4ab2d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:17–20",
    "text": "Some brought suffering upon themselves through their foolish, rebellious ways and wrongdoing.\nThey recoiled from all food and came close to the gates of death.\nThey cried out to YHWH in their distress, and God saved them from their troubles.\nGod sent a word that healed them and delivered them from destruction."
  },
  "ws-a8aa4b3b7f1c04a454": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 138:1–4",
    "text": "Of David. I thank you with my whole heart; before the divine beings I sing to you.\nI bow toward your holy sanctuary and thank your name for your chesed, lovingkindness, and your faithfulness, for you have magnified your name and your word above all.\nOn the day I called, you answered me; you emboldened my nefesh with strength.\nAll the kings of the earth will thank you, YHWH, for they have heard the words of your mouth."
  },
  "ws-a8c2e16c2b0443092b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:25–26",
    "text": "For who can eat and who can find enjoyment apart from me?\nGod gives wisdom, knowledge, and joy to the person who is pleasing in God's sight. To the one who goes astray, God gives the task of gathering and accumulating things to hand over to the one who is pleasing in God's sight. This, too, is hevel (vapor, fleeting breath), a pursuit of the wind."
  },
  "ws-a8db067796731174b6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:19–20",
    "text": "Better a humble spirit among the humble and poor than sharing spoils with the proud.\nThose who consider a matter wisely find good; blessed are those who trust in Adonai."
  },
  "ws-a8dc95f382a4da8da4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 20:1–4",
    "text": "For the music director. A psalm of David.\nMay the Eternal answer you on the day of distress; may the name of the God of Jacob lift you to safety.\nMay God send you help from the sanctuary and sustain you from Zion.\nMay God remember all your offerings and regard your burnt offering with favor. Selah."
  },
  "ws-a905bef957b298b5d6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 12:10–12",
    "text": "Kohelet sought to find words of delight and to write uprightly, words of truth.\nThe words of the wise are like sharp prods, like firmly driven nails are the words of collected sayings. They are given by one shepherd.\nBeyond these, my child, be careful: there is no end to the making of many books, and much study wearies the body."
  },
  "ws-a916f81d3ec6b6780b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:29–32",
    "text": "God stilled the storm, and the waves fell silent.\nThey rejoiced at the quiet, and God guided them to their desired harbor.\nLet them thank YHWH for steadfast love and for wonders done for humanity.\nLet them exalt God in the assembly of the people and offer praise among the elders."
  },
  "ws-a93f2e36668f0e19c2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 147:13–16",
    "text": "God has strengthened the bars of your gates and blessed your children within you.\nGod brings shalom to your borders and satisfies you with the finest wheat.\nGod sends a command to the earth; God's word runs swiftly.\nGod gives snow like wool and scatters frost like ashes."
  },
  "ws-a94b3f0233eab68446": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:73–76",
    "text": "Your hands made and established me; give me understanding so I can learn your mitzvot.\nMay those who live in awe of you see me and rejoice, for I place my hope in your word.\nI know, YHWH, that your judgments are just, and that in faithfulness you have humbled me.\nMay your chesed comfort me, in keeping with your promise to your servant."
  },
  "ws-a9b99b521f1ada850a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 72:9–12",
    "text": "May desert dwellers bow before him, and his enemies lick the dust.\nMay the kings of Tarshish and the islands bring tribute, and the kings of Sheba and Seba offer gifts.\nMay all kings bow before him, and all nations serve him.\nFor he rescues the needy who cry out and the poor who have no one to help them."
  },
  "ws-aa63b775898b1e8ceb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:27",
    "text": "Her house leads along the roads to Sheol, descending to the chambers of death."
  },
  "ws-aa70c92d4bd8315ff0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 62:5–8",
    "text": "They plan only to topple the person from their place of honor; they delight in falsehood. With their mouths they bless; within themselves they curse. Selah.\nFor God alone, be silent, my nefesh (living self), for my hope comes from God.\nGod alone is my rock, my deliverance, my stronghold. I will not be shaken.\nUpon God rests my deliverance and my honor; my strong rock and refuge are in God."
  },
  "ws-aaad0e41be5fad0156": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 46:5–8",
    "text": "There is a river whose streams bring joy to the city of God, the holy dwelling place of the Most High.\nGod is in her midst; she will not be shaken. God will help her at the break of dawn.\nThe nations roar, kingdoms totter; God sounds a voice, and the earth melts.\nThe Eternal of heavenly hosts is with us; the God of Jacob is our stronghold. Selah."
  },
  "ws-ab38d8711855a35eb1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:25–26",
    "text": "A foolish child angers their father and brings bitterness to their mother.\nIt is wrong to fine the righteous or strike noble people for acting honestly."
  },
  "ws-ab3ec51a32276acefd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:121–124",
    "text": "I have practiced justice and righteousness; do not abandon me to my oppressors.\nStand surety for your servant's welfare; do not let the arrogant oppress me.\nMy eyes wear out longing for your deliverance and the promise of your justice.\nAct toward your servant with chesed, and teach me your statutes."
  },
  "ws-ab5f85bfe194a5e7b4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:5–8",
    "text": "Entrust your way to the Eternal; trust in God, and God will act.\nGod will bring forth your righteousness like the light and your justice like the midday sun.\nBe still before the Eternal and wait patiently for God. Do not become angry over someone whose schemes succeed.\nLet go of anger and abandon fury; do not become agitated, for it leads only to harm."
  },
  "ws-abadea429da2efa78f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:29–32",
    "text": "May they be erased from the book of life and not be inscribed with the righteous.\nBut I am poor and in pain; may Your deliverance, God, set me safely on high.\nI will praise God's name in song and magnify God with todah (thanksgiving).\nThis will be more pleasing to the Eternal than a bull, an ox with horns and hooves."
  },
  "ws-abc26679051ca2f746": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 73:1–4",
    "text": "A psalm of Asaph. Truly God is good to Israel, to those who are pure of heart.\nAs for me, my feet had nearly slipped; my steps had almost given way.\nFor I envied the arrogant when I saw the shalom (prosperity) of the wicked.\nFor they face no pains as they die, and their bodies are strong."
  },
  "ws-abdac4a4aec95585da": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 6:7–9",
    "text": "All human labor is for the mouth, yet the nefesh (living self) is never filled.\nWhat advantage do the wise have over fools? What advantage does a poor person have who knows how to conduct themselves among the living?\nBetter what the eyes see than the wandering of the nefesh. This, too, is hevel (vapor, fleeting breath), a pursuit of the wind."
  },
  "ws-abf1d54be25f205769": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:23–24",
    "text": "How joyful it is to give an apt answer; how good a word spoken at the right moment.\nFor those with insight the path of life leads upward, away from Sheol below."
  },
  "ws-abfb6476dd9b77fafe": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:3–4",
    "text": "Doing tzedakah (righteousness) and mishpat (justice) is more welcome to YHWH than sacrifice.\nHaughty eyes and an arrogant heart, the lamp of the wicked, are sin."
  },
  "ws-ac81955a6d403e67d8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 4:4–6",
    "text": "I saw that all hard work and skillful achievement come from one person's envy of another. This, too, is hevel (vapor, fleeting breath), a pursuit of the wind.\nFools fold their hands and consume their own flesh.\nBetter a handful of rest than two handfuls of toil and a pursuit of the wind."
  },
  "ws-acd637ee93900c9e56": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 91:1–4",
    "text": "Whoever dwells in the shelter of the Most High will spend the night in the shadow of Shaddai (the Almighty).\nI say to the Eternal, “My refuge and fortress, my God in whom I trust.”\nGod will rescue you from the hunter’s snare, from a devastating plague.\nGod will cover you with feathers; beneath God's wings you can find refuge. God's faithfulness is shield and protection."
  },
  "ws-ad19bbb5f3ca1b73ae": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:9–10",
    "text": "The human heart plans its path; Adonai establishes each step.\nAn oracle rests on the king's lips; in judgment his speech must not betray justice."
  },
  "ws-ad573ab92682de83c1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:7–8",
    "text": "The rich rule over the poor, and the borrower becomes a servant of the lender.\nWhoever sows injustice will reap trouble; the rod of their fury will come to an end."
  },
  "ws-adaf6c9a6d312172ff": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:145–148",
    "text": "I call out with my whole heart; answer me, YHWH, and I will safeguard your statutes.\nI call to you: rescue me, and I will keep your testimonies.\nI rise before dawn and cry for help; I put my hope in your word.\nMy eyes are awake before the watches of the night, so I can meditate on your promise."
  },
  "ws-adb165149c35a29083": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:7–8",
    "text": "Wisdom is beyond the reach of a fool, who has nothing to say at the city gate.\nSomeone who plans to do harm will be known as a schemer."
  },
  "ws-adf061590ad27d50fd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 55:13–16",
    "text": "It is not an enemy who taunts me, for that I could bear; it is not someone who hates me who boasts against me, for I could hide from them.\nIt is you, my equal, my companion and my intimate friend,\nwith whom I shared sweet counsel; we walked together amid the throng in the house of God.\nMay death surprise them; may they go down alive into Sheol (realm of the dead), for evil is in their homes and within them."
  },
  "ws-ae0c9132525ab73b5f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:7–8",
    "text": "A satisfied nefesh (appetite) rejects honey from the comb; to a hungry one, every bitter thing tastes sweet.\nA bird wandering from its nest: a person wandering from home."
  },
  "ws-ae39912ec936f935f0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 7:13–16",
    "text": "If the wicked do not turn back, God sharpens the sword, draws the bow and makes it ready.\nGod has prepared deadly weapons for them and makes the arrows blaze.\nSee how people conceive wrongdoing, become pregnant with trouble, and give birth to falsehood.\nThey dig a pit and hollow it out, only to fall into the trap they made."
  },
  "ws-ae4264daa5a67cc5b9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:7–8",
    "text": "The memory of a righteous person is a blessing; the name of the wicked decays.\nA person wise of heart accepts instruction, but foolish speech leads to ruin."
  },
  "ws-aebe02668c2e515891": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:27–28",
    "text": "Whoever seeks out good seeks favor, but whoever pursues harm will find it coming their way.\nWhoever trusts in wealth will fall, but the righteous will flourish like a green leaf."
  },
  "ws-aeebb6977e6209d1ab": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 76:13",
    "text": "God cuts down the spirit of rulers, and inspires awe among the kings of the earth."
  },
  "ws-af282a2329b14639fc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 3:9",
    "text": "Deliverance belongs to the Eternal One; may Your blessing rest on Your people. Selah."
  },
  "ws-af727696b851d47a24": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 21:13–14",
    "text": "You will make them turn their backs as you aim your bowstrings toward their faces.\nRise high, Eternal, in Your strength; we will sing and make music in praise of Your might."
  },
  "ws-b00fb394f2a39ced80": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:5–6",
    "text": "Free yourself like a gazelle from a grasp, like a bird from the hand of a trapper.\nGo to the ant, you who are idle; observe her ways and learn wisdom."
  },
  "ws-b02576c8851144024a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 94:1–4",
    "text": "God of retribution, Eternal One, God of retribution, shine forth!\nRise up, Judge of the earth; return to the arrogant what they deserve.\nHow long will the wicked, Eternal One, how long will they exult?\nThey pour out insolent words; all who cause harm boast of themselves."
  },
  "ws-b0446afbf46a00e403": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 96:9–12",
    "text": "Bow before the Eternal in holy splendor; tremble in God's presence, all the earth.\nSay among the nations, “The Eternal reigns!” The world stands firm, unshaken. God will judge peoples with fairness.\nLet the heavens rejoice and the earth be glad; let the sea roar and all that fills it.\nLet the field exult and everything in it; then all the trees of the forest will sing for joy"
  },
  "ws-b0a584923cff8f53ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:37–40",
    "text": "God brought the people out with silver and gold; no one in their tribes stumbled.\nEgypt was glad when they left, for dread of them had fallen upon the Egyptians.\nGod spread a cloud as a covering and fire to light the night.\nThey asked, and God brought quail and satisfied them with bread from heaven."
  },
  "ws-b0db76fe2cba6a1ec7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 65:9–12",
    "text": "Those who live at the farthest reaches stand in awe of Your signs; You make the places of morning and evening sing for joy.\nYou attend to the earth and water her, making her abundantly rich. God's stream is full of water; You prepare their grain, for so You prepare the earth.\nYou drench her furrows and level her ridges; You soften her with showers and bless her growth.\nYou crown the year with Your goodness, and Your tracks overflow with abundance."
  },
  "ws-b0ffcc3be1fb99c1cb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 101:1–4",
    "text": "A psalm of David. I will sing of chesed (steadfast love) and justice; to you, Eternal One, I will make music.\nI will pay attention to the path of integrity. When will you come to me? I will walk with an honest heart within my house.\nI will set no worthless thing before my eyes. I hate the actions of those who turn aside; they will not cling to me.\nA crooked heart will depart from me; I will have nothing to do with evil."
  },
  "ws-b12ca626d59258f126": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 100:1–4",
    "text": "A psalm of todah (thanksgiving). Shout joyfully to the Eternal, all the earth.\nServe the Eternal with joy; come into God's presence with singing.\nKnow that the Eternal is God. God made us, and we belong to God, God's people and the flock of God's pasture.\nEnter God's gates with thanksgiving, God's courtyards with praise; give thanks and bless God's name."
  },
  "ws-b195ba8fc99f6138b1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 4:9",
    "text": "In shalom (peace) I will lie down and sleep, for You alone, Eternal One, let me dwell securely."
  },
  "ws-b1d359412440513993": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:3–4",
    "text": "Beside the gates, at the mouth of the city, at the entranceways, she cries aloud:\n“I call to you, people; my voice reaches all humanity."
  },
  "ws-b2071adf7f7bc89f30": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:1–2",
    "text": "Proverbs of Solomon: a wise child brings joy to a father; a foolish child brings sorrow to a mother.\nTreasures gained by wrongdoing offer no benefit, but tzedakah (righteousness) rescues from death."
  },
  "ws-b23ecbf0803652f90e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:15–16",
    "text": "Through me rulers govern and leaders decree justice.\nThrough me officials exercise authority, and nobles judge justly."
  },
  "ws-b244189abcaf90108e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:25–28",
    "text": "They have seen Your processions, God, the processions of my God, my Sovereign, in the sanctuary.\nThe singers go first, the musicians follow, with young women playing tambourines among them.\nIn the assemblies bless God, the Eternal, from the fountain of Israel.\nThere is Benjamin, the youngest, leading them; the rulers of Judah in their company, the rulers of Zebulun, the rulers of Naphtali."
  },
  "ws-b25500cbe73ef5a0b5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:27–28",
    "text": "Those who restrain their words know knowledge; people of understanding keep a calm spirit.\nEven fools who keep silent may be thought wise; those who close their lips are considered discerning."
  },
  "ws-b28b73425014fad2be": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:7–8",
    "text": "Even the siblings of a poor person shun them; how much more do friends keep their distance. They pursue them with words, yet they are gone.\nThose who acquire a discerning heart love their own nefesh (self); those who safeguard understanding find good."
  },
  "ws-b303df7a3e89ba1149": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:29–31",
    "text": "May my accusers be clothed in disgrace and wrapped in their shame like a cloak.\nI will thank YHWH aloud with great gratitude and offer praise in the midst of many.\nFor God stands at the right hand of the needy to rescue them from those who condemn their lives."
  },
  "ws-b333014eda253dd56d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:21–24",
    "text": "He appointed him master of his household and overseer of all his possessions,\nTo bind his officials at will and teach his elders wisdom.\nThen Israel came to Egypt; Jacob lived as a foreigner in the land of Ham.\nGod made the people thrive and become stronger than their enemies."
  },
  "ws-b36caefed28f36d33d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 6:5–8",
    "text": "Turn back, Eternal One; rescue my life. Save me for the sake of Your chesed (steadfast love).\nFor in death there is no remembrance of You; in Sheol (the realm of the dead), who can give You thanks?\nI am exhausted from groaning; every night I soak my bed, flooding my couch with tears.\nMy eyes grow dim with grief, worn out because of all who oppress me."
  },
  "ws-b38818a72a3170635a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:29–30",
    "text": "Who has sorrow? Who has distress? Who has quarrels, complaints, needless wounds and bloodshot eyes?\nThose who linger over wine, those who come to sample mixed drinks."
  },
  "ws-b38cbecee81942ae46": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 29:9–11",
    "text": "The voice of the Eternal sends deer into labor and strips forests bare; in God's sanctuary all cry, Glory!\nThe Eternal sat enthroned over the flood; the Eternal reigns forever.\nMay the Eternal give strength to the people; may the Eternal bless the people with shalom (peace)."
  },
  "ws-b38d32756d245efd08": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:13–14",
    "text": "who leave upright paths to walk along roads of darkness,\nwho delight in causing harm and rejoice in twisted wrongdoing,"
  },
  "ws-b3cbf34fd358c1ec9d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:27–28",
    "text": "If you have nothing with which to pay, why should they take your bed from under you?\nDo not move the ancient boundary marker that your ancestors set."
  },
  "ws-b3fd8d72d4374def39": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:13–14",
    "text": "Do not withhold discipline from a child; if you strike them with a rod, they will not die.\nYou strike with the rod, and save their nefesh (living self) from Sheol (the realm of the dead)."
  },
  "ws-b406ef8169acaa0933": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:3–4",
    "text": "A crucible refines silver and a furnace refines gold; Adonai examines hearts.\nAn evildoer listens to harmful speech; a liar attends to a destructive tongue."
  },
  "ws-b421f50aa3fc7da953": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 93:5",
    "text": "Your testimonies are utterly trustworthy; holiness adorns your house, Eternal One, for all time."
  },
  "ws-b49aa2b4484cdf1349": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 93:1–4",
    "text": "The Eternal reigns, clothed in majesty; the Eternal is clothed in strength, girded with power. The world stands firm and cannot be shaken.\nYour throne has stood firm from long ago; you are from eternity.\nThe rivers have lifted up, Eternal One, the rivers have lifted their voices; the rivers lift their pounding waves.\nMightier than the roar of vast waters, mightier than the breakers of the sea, is the Eternal on high."
  },
  "ws-b561c9b180c6258540": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 85:13–14",
    "text": "The Eternal will give what is good, and our land will yield its harvest.\nRighteousness will walk before God and make a path for God's footsteps."
  },
  "ws-b581c7f57d32329109": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:21–22",
    "text": "Under three things the earth trembles; four it cannot bear:\nUnder an enslaved person who becomes king, and a fool who has more than enough bread;"
  },
  "ws-b59dcddc9b0314911b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 112:9–10",
    "text": "They give freely to those in need; their righteousness endures forever, their strength rises in honor.\nThe wicked see this and grow angry; they grind their teeth and waste away. The desire of those who do harm comes to nothing."
  },
  "ws-b5c6d71e2ad248a49c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 54:1–4",
    "text": "For the music leader, with stringed instruments. A maskil (reflective song) of David,\nwhen the people of Ziph came and told Saul, “Is David not hiding among us?”\nGod, save me through Your name and vindicate me through Your gevurah (strength).\nGod, hear my tefillah (prayer); listen to the words of my mouth."
  },
  "ws-b5dd53d84fcddb6e36": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:21–24",
    "text": "The wicked borrow and do not repay; the righteous show grace and give.\nFor those whom God blesses will inherit the land, while those whom God curses will be cut off.\nThe steps of a person are made firm by the Eternal, who delights in their way.\nThough they stumble, they will not be thrown down, for the Eternal holds their hand."
  },
  "ws-b6079d50fdacf7feea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 12:4–6",
    "text": "When the doors to the street are closed and the sound of grinding grows faint; when one rises at the sound of a bird, and all the daughters of song are lowered.\nWhen people fear heights and terrors along the road; the almond tree blossoms, the grasshopper drags itself along, and the caper berry fails. For people are going to their eternal home, and mourners circle the street.\nBefore the silver cord is snapped and the golden bowl is broken, before the pitcher shatters at the spring and the wheel breaks at the cistern."
  },
  "ws-b6364c3b2ea4e49198": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:5–8",
    "text": "If only my ways were steady in keeping your statutes!\nThen I would not feel ashamed as I look upon all your mitzvot, your commandments.\nI will thank you with an upright heart as I learn your just judgments.\nI will keep your statutes; do not abandon me entirely."
  },
  "ws-b648e454ab13a43a43": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:17–18",
    "text": "The highway of the upright turns away from harm; whoever watches their path guards their nefesh (life).\nPride comes before a collapse; an arrogant ruach (spirit) comes before a fall."
  },
  "ws-b6b8221a8a20718a5a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:19–20",
    "text": "The way of the wicked is like deep darkness; they do not know what makes them stumble.\nMy child, pay attention to my words; incline your ear to my sayings."
  },
  "ws-b6f5423c789106b071": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:21–24",
    "text": "When the Eternal heard, God became angry; fire was kindled against Jacob, and anger rose against Israel,\nbecause they did not believe in God or trust God's deliverance.\nYet God commanded the skies above and opened the doors of the heavens.\nGod rained manna upon them to eat and gave them the grain of the heavens."
  },
  "ws-b6fe3940495c8d627e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:21–22",
    "text": "Heavy drinking and gluttony lead to poverty, and drowsiness dresses people in rags.\nListen to your father, who gave you life, and do not despise your mother when she grows old."
  },
  "ws-b7110e5fec9f218ee3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:21–22",
    "text": "Those who lack discernment find joy in folly; people of understanding walk straight.\nPlans fail without confidential counsel; with many advisers they succeed."
  },
  "ws-b72ab1d246be4c07d7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:9–12",
    "text": "I have become a stranger to my siblings, an outsider to my mother's children.\nFor zeal for Your house has consumed me, and the insults of those who insult You have fallen upon me.\nI wept and humbled my nefesh (living self) with fasting, and even that became a cause for reproach.\nI made sackcloth my clothing, and I became a byword to them."
  },
  "ws-b745c50913da20a88e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:15–16",
    "text": "Do not lie in wait, you who do wrong, at the home of someone righteous; do not ravage their resting place.\nA righteous person falls seven times and gets up again; those who do wrong stumble into disaster."
  },
  "ws-b746bb3bb52cc612e4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 13:1–4",
    "text": "For the leader. A psalm of David.\nHow long, Eternal One? Will You forget me forever? How long will You hide Your face from me?\nHow long must I wrestle with plans within myself, carrying sorrow in my heart all day? How long will my enemy triumph over me?\nLook at me, answer me, Eternal One, my God. Give light to my eyes, lest I sleep the sleep of death."
  },
  "ws-b75d24b19bcb5567f0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:21–22",
    "text": "A wise-hearted person is called discerning; gracious speech deepens learning.\nGood judgment is a spring of life to those who possess it; folly is the discipline of fools."
  },
  "ws-b7db1a2eb69c29e3e4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 140:13–14",
    "text": "I know YHWH will uphold the cause of the poor and justice for the needy.\nThe righteous will indeed thank your name; the upright will dwell in your presence."
  },
  "ws-b839f786cc3f1ea850": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:21–22",
    "text": "Having a foolish child brings grief; the father of a fool finds no joy.\nA joyful heart brings healing; a crushed ruach (spirit) dries up the bones."
  },
  "ws-b842363711c6185b49": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 25:21–22",
    "text": "May integrity and uprightness protect me, for I hope in you.\nRedeem Israel, God, from all its troubles."
  },
  "ws-b881858d8da2af885e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:23–24",
    "text": "A wicked person takes a secret bribe to distort the paths of justice.\nWisdom is right before a discerning person; a fool's eyes wander to the ends of the earth."
  },
  "ws-b8ea360e281372076e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:3–4",
    "text": "Then do this, my child, and free yourself, for you have fallen into your neighbor's hands: go, humble yourself, and urgently appeal to your neighbor.\nGive no sleep to your eyes and no slumber to your eyelids."
  },
  "ws-b910c95197cf0d2010": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:21–22",
    "text": "If your enemy is hungry, give them bread to eat; if they are thirsty, give them water.\nFor you will heap hot coals upon their head, and the Divine will repay you."
  },
  "ws-b9136b1f0342a1d155": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:1–2",
    "text": "The proverbs of Solomon, son of David, king of Israel:\nTo know chochmah (wisdom) and musar (ethical discipline), to understand words of insight;"
  },
  "ws-b97567306cfa9e431d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:31–32",
    "text": "Do not envy a violent person or choose any of their ways.\nFor Adonai abhors crookedness; God's intimate counsel is with the upright."
  },
  "ws-b97f2a26b29fff5860": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:31",
    "text": "Give her the fruit of her own hands, and let her deeds praise her at the city gates."
  },
  "ws-b997067f42830de79a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:25–26",
    "text": "Do not covet her beauty in your heart or let her capture you with her eyes.\nFor the price of a sex worker is a loaf of bread, but another person's wife may hunt for a precious life."
  },
  "ws-b9c88ca82900641aa9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 77:13–16",
    "text": "I will meditate on all Your work and reflect on Your deeds.\nGod, Your way is in holiness. What god is great like God?\nYou are the God who does wonders; You have made Your strength known among the peoples.\nWith Your arm You redeemed Your people, the descendants of Jacob and Joseph. Selah."
  },
  "ws-ba270f8135dd8d6132": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 67:1–4",
    "text": "For the music leader, with stringed instruments. A psalm, a song.\nMay God show us grace and bless us; may God's face shine upon us. Selah.\nSo that Your way may be known on earth, Your deliverance among all nations.\nMay the peoples thank You, God; may all the peoples thank You."
  },
  "ws-ba43ab9c2ce7e668df": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 99:5–8",
    "text": "Exalt the Eternal our God and bow at God's footstool; holy is the Eternal.\nMoses and Aaron were among God's priests, Samuel among those who called God's name. They called to the Eternal, who answered them.\nFrom a pillar of cloud God spoke to them; they kept the testimonies and the statute God gave them.\nEternal One our God, you answered them; you were a forgiving God to them, yet you held them accountable for their deeds."
  },
  "ws-bab87bd1a15ac312cd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 59:9–12",
    "text": "But You, Eternal One, laugh at them; You mock all the nations.\nAgainst their strength I watch for You, for God is my stronghold.\nThe God of my chesed (steadfast love) will meet me; God will let me see the defeat of my adversaries.\nDo not kill them, lest my people forget. Scatter them by Your power and bring them low, Adonai (Divine Sovereign), our shield."
  },
  "ws-bb0bcbc9cb8fca6b2b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:21–24",
    "text": "Let them thank YHWH for steadfast love and for wonders done for humanity.\nLet them offer sacrifices of gratitude and tell of God's deeds with joyful song.\nThose who went down to the sea in ships, doing their work on vast waters,\nSaw YHWH's deeds and divine wonders in the depths."
  },
  "ws-bb3f31f62bce064ce2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:5–6",
    "text": "Acquire chochmah (wisdom); acquire binah (understanding). Do not forget or turn aside from the words of my mouth.\nDo not abandon her and she will guard you; love her and she will protect you."
  },
  "ws-bb74d87bcb8248d80f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 34:9–12",
    "text": "Taste and see that the Eternal is good; happy is anyone who takes refuge in God.\nStand in awe of the Eternal, you holy ones, for those who live in awe lack nothing.\nYoung lions grow poor and hungry, but those who seek the Eternal lack no good thing.\nCome, children, listen to me; I will teach you yirah (awe) of the Eternal."
  },
  "ws-bc266a6f095b7c96f5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:7–8",
    "text": "The lips of the wise scatter knowledge; the hearts of fools do otherwise.\nThe sacrifice of the wicked is abhorrent to Adonai; the tefillah (prayer) of the upright brings divine delight."
  },
  "ws-bc27ac8a2280f36274": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 2:9–12",
    "text": "You will shatter them with an iron rod, breaking them like a potter's vessel.\nSo now, kings, show wisdom; let yourselves be instructed, judges of the earth.\nServe the Eternal One with yirah (awe), and rejoice with trembling.\nOffer homage, lest God become angry and you perish along the way, for divine anger can flare in a moment. Happy are all who take refuge in God. [The opening Hebrew phrase is uncertain.]"
  },
  "ws-bc44bbad92e03626cf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:11–12",
    "text": "Through the blessing of the upright a city rises; through the speech of the wicked it is torn down.\nSomeone who despises their neighbor lacks discernment; someone of understanding keeps silent."
  },
  "ws-bc56d05564daf70b19": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:21–22",
    "text": "to give those who love me something of lasting substance and fill their treasuries.\nAdonai acquired me (qanani, also understood as ‘created me’) as the beginning of God's way, before the works of long ago."
  },
  "ws-bc89c94a21a913db8c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:13–14",
    "text": "winking with the eyes, signaling with the feet, pointing with the fingers,\nwith perversity in the heart, plotting harm at all times and sowing discord."
  },
  "ws-bc96e6de72f505637e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 103:9–12",
    "text": "God does not contend forever or hold on to anger endlessly.\nGod has not dealt with us according to our sins or repaid us according to our wrongdoings.\nAs high as the heavens are above the earth, so strong is God's chesed (steadfast love) toward those who stand in awe of God.\nAs far as east is from west, so far has God removed our transgressions from us."
  },
  "ws-bcc87040adc73b3df5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:13–16",
    "text": "May his descendants be cut off; may their name be erased in the next generation.\nMay the wrongdoing of his ancestors be remembered before YHWH, and his mother's sin never be erased.\nMay these be continually before YHWH, until their memory is cut off from the earth.\nFor he did not remember to act with chesed, but pursued the poor, the needy, and the brokenhearted to death."
  },
  "ws-bd062791282591de87": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:5–8",
    "text": "The cords of death wrapped around me; torrents of destruction terrified me.\nThe cords of Sheol surrounded me, the snares of death lay in my path.\nIn my distress I called to the Eternal; I cried for help to my God. From the holy sanctuary my voice was heard; my cry reached God's ears.\nThe earth heaved and shook, the foundations of the mountains trembled and surged, for God was angry."
  },
  "ws-bd4c29446f9ab3a06e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:33–36",
    "text": "God turns rivers into wilderness and springs into thirsty ground,\nA fruitful land into salt flats because of the wrongdoing of its inhabitants.\nGod turns wilderness into pools of water and dry land into springs.\nGod settles hungry people there, and they establish a city to live in."
  },
  "ws-bd9083729400beaf78": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 90:9–12",
    "text": "All our days pass under your anger; our years end like a sigh.\nOur years number seventy, or eighty with strength; even their pride is toil and trouble. They pass quickly, and we fly away.\nWho knows the strength of your anger, or the measure of your fury in proportion to the awe you inspire?\nTeach us to count our days, so that we may acquire a heart of chokhmah (wisdom)."
  },
  "ws-bda4a5dd6f1a3a2838": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:5–8",
    "text": "Remember the wonders God performed, the signs and the judgments spoken.\nYou descendants of Abraham, God's servant, children of Jacob, whom God chose.\nYHWH is our God; God's judgments reach throughout the earth.\nGod remembers the brit, the covenant, forever, the promise given for a thousand generations."
  },
  "ws-be21cd7d9cd7120a0e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:3–4",
    "text": "A discerning person sees danger and takes shelter; the inexperienced press on and suffer for it.\nThe fruit of humility and awe of YHWH is wealth, honor and life."
  },
  "ws-bebb5728a0b2c29cb9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:11–12",
    "text": "Sheol (the realm of the dead) and Abaddon (destruction) lie open before Adonai; how much more the hearts of human beings.\nA scoffer dislikes being corrected and will not go to the wise."
  },
  "ws-bf043fd22a4bc06c95": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:27–28",
    "text": "Awe of Adonai is a spring of life, turning people away from the snares of death.\nA populous nation is a king's glory; without a people a ruler falls."
  },
  "ws-bf0ed6df97262ee5ad": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:9–12",
    "text": "Smoke rose from God's nostrils; consuming fire came from God's mouth, glowing coals blazed forth.\nGod bent the heavens down and descended, thick darkness beneath God's feet.\nGod mounted a keruv (cherub) and flew, soaring on the wings of the wind.\nGod made darkness a hiding place, a shelter all around: dark waters and dense clouds."
  },
  "ws-bf2ef84f0d6a519fec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:37–40",
    "text": "His descendants will endure forever, and his throne will be like the sun before me.\nIt will be established forever like the moon, a faithful witness in the sky. Selah.\nBut You have rejected and cast aside Your anointed one; You have grown angry with him.\nYou have repudiated the brit (covenant) with Your servant; You have profaned his crown in the dust."
  },
  "ws-bf381fadc947ebc6dd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 64:1–4",
    "text": "For the music leader. A psalm of David.\nHear my voice, God, as I express my distress; protect my life from the terror of the enemy.\nHide me from the schemes of those who do harm, from the tumult of those who act wrongfully.\nThey sharpen their tongues like swords and aim their arrows of bitter words,"
  },
  "ws-bfad39a205a968a3a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:69–72",
    "text": "God built the sanctuary like the heights, like the earth established forever.\nGod chose David, God's servant, and took him from the sheepfolds.\nFrom tending nursing ewes, God brought him to shepherd Jacob, God's people, and Israel, God's inheritance.\nHe tended them with integrity of heart and guided them with skillful hands."
  },
  "ws-bfbc17e19cafd9589d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:9–10",
    "text": "A false witness will not go unpunished; those who breathe lies will perish.\nLuxury is ill suited to a fool; how much more is it for a servant to rule over officials."
  },
  "ws-bfbe6c284329c974fc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 111:9–10",
    "text": "God sent redemption to the people and established the covenant forever; holy and awe-inspiring is God's name.\nThe beginning of chochmah, wisdom, is awe of YHWH; all who practice it gain good understanding. God's praise endures forever."
  },
  "ws-c00269db8ed0de7a9d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 121:5–8",
    "text": "YHWH is your guardian; YHWH is the shade beside your right hand.\nThe sun will not strike you by day, nor the moon by night.\nYHWH will guard you from all harm, will guard your nefesh, your very life.\nYHWH will guard your going out and your coming in, from now and forever."
  },
  "ws-c04ddf7c25d559bd3b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 69:17–20",
    "text": "Answer me, Eternal One, for Your chesed (steadfast love) is good. In Your abundant rachamim (compassion), turn toward me.\nDo not hide Your face from Your servant, for I am in distress. Answer me quickly!\nDraw near to my nefesh (living self) and redeem it; ransom me because of my enemies.\nYou know my reproach, my shame and humiliation; all my adversaries are before You."
  },
  "ws-c06f1e46dc07693bb8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:15–16",
    "text": "The rod and correction give wisdom; a child left unchecked brings shame to their mother.\nWhen the wicked increase, wrongdoing increases; the righteous will see their downfall."
  },
  "ws-c071c43ebfa227cd2e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 128:5–6",
    "text": "May YHWH bless you from Zion; may you see Jerusalem flourish all the days of your life.\nMay you see your children’s children. Shalom upon Israel."
  },
  "ws-c080d4995d9e9af869": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 55:17–20",
    "text": "But I will call to God, and the Eternal will save me.\nEvening, morning, and noon I will speak my anguish and groan, and God will hear my voice.\nGod redeems my nefesh (living self) in shalom (peace) from the battle against me, for many are arrayed against me.\nGod will hear and humble them, the One enthroned from ancient times. Selah. For they do not change and have no awe of God."
  },
  "ws-c09e1a17d4c358943a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:23–24",
    "text": "Know the condition of your flocks; give your attention to your herds.\nWealth does not last forever, and does a crown endure through every generation?"
  },
  "ws-c0a9d6fc3ae0054f5f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:5–6",
    "text": "A false witness will not go unpunished; those who breathe lies will not escape.\nMany seek the favor of generous people; everyone is a friend to the person who gives gifts."
  },
  "ws-c0b54632494ac41b8b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:11–12",
    "text": "Foresight will watch over you; understanding will protect you.\nThey will rescue you from harmful ways and from people who speak deceitfully,"
  },
  "ws-c0bce22b94281aa711": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:3–4",
    "text": "With wrongdoing comes contempt, and with disgrace comes insult.\nThe words of a person's mouth are deep waters; the spring of Chochmah (wisdom) is a flowing stream."
  },
  "ws-c12ac9b614fd9d810d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:19–20",
    "text": "A gossip reveals secrets; keep away from someone who talks too freely.\nWhoever curses their father or mother will have their lamp extinguished in utter darkness."
  },
  "ws-c1387bee2fe7792462": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:17–20",
    "text": "Yet they continued to sin against God, rebelling against the Most High in the dry land.\nThey tested God in their hearts, demanding food to satisfy their appetites.\nThey spoke against God, saying, “Can God set a table in the wilderness?\nLook, God struck a rock, waters flowed, and streams flooded out. Can God also give bread and provide meat for God's people?”"
  },
  "ws-c14484a260ae62aaf1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:29–30",
    "text": "Many women have acted with strength and capability, and you surpass them all.\nCharm is deceptive and beauty is hevel (a fleeting breath); a woman who holds the Divine in awe deserves praise."
  },
  "ws-c15698fa7099bc8db6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:1–2",
    "text": "Wrongdoers flee when no one pursues them; the righteous are confident as young lions.\nWhen a land is in rebellion, it has many rulers; through a person of understanding and knowledge, its order endures."
  },
  "ws-c214bcc001ea6fa1f3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:27–28",
    "text": "The lazy will not roast their game; diligence is a person's precious resource.\nLife is found along the path of tzedakah (righteousness); its way leads away from death."
  },
  "ws-c2ae1753f9c254d85d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 5:4–6",
    "text": "Better not to make a vow than to make one and fail to fulfill it.\nDo not let your mouth lead your body into wrongdoing, and do not say in the presence of the messenger, “It was a mistake.” Why should God be angered by your words and destroy the work of your hands?\nFor with many dreams come fleeting things and many words. Stand in awe of God."
  },
  "ws-c38a57a3892f417393": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 9:13–15",
    "text": "I saw this example of wisdom under the sun, and it seemed great to me.\nThere was a small city with few people in it. A great king came against it, surrounded it, and built huge siegeworks around it.\nA poor and wise man was found there, and by his wisdom he saved the city. Yet no one remembered that poor man."
  },
  "ws-c398b9f5652a856b12": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:5–8",
    "text": "You set the earth on its foundations so that it would never be shaken.\nYou covered it with the deep as with a garment; waters stood above the mountains.\nAt your rebuke they fled; at the sound of your thunder they hurried away.\nMountains rose and valleys sank, to the place you established for them."
  },
  "ws-c3c680865ece46463f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:29–30",
    "text": "Violent people entice their neighbors and lead them down harmful paths.\nA person narrowing their eyes to plot deception, pursing their lips, brings harm to fruition."
  },
  "ws-c3ecad5e088441de49": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:11–12",
    "text": "My child, do not reject the musar (guidance) of Adonai or grow weary of God's correction.\nFor Adonai corrects those whom God loves, as a father corrects the child in whom he delights."
  },
  "ws-c3f3bf7cecd634a2c5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:13–14",
    "text": "Do not love sleep, or poverty will overtake you; open your eyes and you will have enough bread.\n‘It's no good, no good,’ says the buyer, then walks away and boasts about the bargain."
  },
  "ws-c3fa9e69a50e95a419": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:1–4",
    "text": "For the music director, according to 'The Deer of the Dawn.' A psalm of David.\nMy God, my God, why have You forsaken me? Far from my rescue are the words of my roaring.\nMy God, I call by day and You do not answer; at night, and I find no rest.\nYet You are holy, enthroned amid the praises of Israel."
  },
  "ws-c4159c50864def8c83": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 10:9–12",
    "text": "They lie hidden like lions in a thicket, waiting to seize the poor, dragging them away in their net.\nThey crouch low, and the helpless fall beneath their strength. [The Hebrew is difficult here.]\nThey say in their hearts, 'God has forgotten, hidden the divine face, and will never see.'\nRise, Eternal One! God, raise Your hand; do not forget the oppressed."
  },
  "ws-c444e51e79000a4050": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:23–24",
    "text": "In time, someone who corrects another will find more favor than someone who flatters with their tongue.\nWhoever robs their father and mother and says, “There is no wrongdoing,” is a companion of the destroyer."
  },
  "ws-c46ed10f952297e02d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:1–2",
    "text": "When you sit down to eat with a ruler, pay close attention to what is before you.\nPut a knife to your throat if you are a person given to appetite."
  },
  "ws-c4a82b911583ba76a6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:105–108",
    "text": "Your word is a lamp for my feet and a light for my path.\nI have sworn and will fulfill my vow to keep your just judgments.\nI am deeply afflicted, YHWH; revive me according to your word.\nPlease accept the offerings of my lips, YHWH, and teach me your judgments."
  },
  "ws-c4c72f67f7e98597a6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:25–28",
    "text": "For God did not despise or reject the suffering of the afflicted, or hide from them; when they cried out, God listened.\nFrom You comes my praise in the great assembly; I will fulfill my vows before those who stand in awe of You.\nThe humble will eat and be satisfied; those who seek the Eternal will offer praise. May your hearts live forever!\nAll the ends of the earth will remember and turn back to the Eternal; all the families of the nations will bow down before You."
  },
  "ws-c4da01d69a6ad5390b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 34:5–8",
    "text": "I sought the Eternal, who answered me and rescued me from all my fears.\nThose who look toward God become radiant; their faces will not be covered with shame.\nThis afflicted person cried out, and the Eternal heard, saving them from all their troubles.\nThe messenger of the Eternal encamps around those who live in awe of God and rescues them."
  },
  "ws-c50a399bfb4b18f603": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:33–34",
    "text": "They will encounter injury and disgrace, and their dishonor will not be erased.\nFor jealousy fills a man with rage, and he will show no mercy on the day of revenge."
  },
  "ws-c512bc29bef0eeb071": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:23–24",
    "text": "Unequal weights are abhorrent to YHWH; dishonest scales are no good.\nOur steps come from YHWH; how can a human being understand their own path?"
  },
  "ws-c51ec240d2856f9d4a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:1–4",
    "text": "For the music leader. A psalm of David, a song.\nMay God arise; may God's enemies scatter, and may those who hate God flee from the Divine presence.\nAs smoke is driven away, drive them away; as wax melts before the fire, let the wicked perish before God.\nBut let the righteous rejoice, let them exult before God and be glad with joy."
  },
  "ws-c53bf36ca23bf70862": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 41:5–8",
    "text": "I said, “Eternal One, show me grace; heal my nefesh (living self), for I have wronged You.”\nMy enemies speak ill of me: “When will this person die and their name disappear?”\nWhen one comes to see me, they speak falsehood, gathering malice in their heart; when they go outside, they spread it.\nAll who hate me whisper together against me; they imagine the worst for me."
  },
  "ws-c5501b0c1bfd3f0b76": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 73:25–28",
    "text": "Whom have I in the heavens? With You, I desire nothing on earth.\nMy flesh and my heart may fail, but God is the rock of my heart and my portion forever.\nFor look, those who are far from You perish; You bring to an end all who are unfaithful to You.\nAs for me, nearness to God is good for me. I have made Adonai, the Eternal One, my refuge, so I can tell of all Your works."
  },
  "ws-c55739a5ba34a65461": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:9–10",
    "text": "The path of the wicked is abhorrent to Adonai, who loves those pursuing tzedakah (righteousness).\nSevere discipline awaits those who abandon the path; those who hate correction die."
  },
  "ws-c5de2f0443f5145ad4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:5–6",
    "text": "Every word of God is refined; God is a shield to those who take refuge in the Divine.\nDo not add to the Divine's words, lest you be corrected and shown to be a liar."
  },
  "ws-c643c9984ec6eccc07": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 26:5–8",
    "text": "I hate gatherings of those who do harm; I will not sit with the wicked.\nI wash my hands in innocence and walk around your altar, Eternal One,\nraising my voice in gratitude and recounting all your wonders.\nEternal One, I love the dwelling place of your house, the place where your glory resides."
  },
  "ws-c66909281fa4f5a928": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 147:9–12",
    "text": "Who gives animals their food and feeds the young ravens when they cry.\nGod takes no delight in the strength of a horse or pleasure in a person’s powerful legs.\nYHWH delights in those who live in awe, in those who hope for God's chesed, lovingkindness.\nJerusalem, celebrate YHWH; Zion, praise your God."
  },
  "ws-c685796fa04feedffb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:23–24",
    "text": "Then you will walk your way safely and your foot will not stumble.\nWhen you lie down, you will not be afraid; you will rest and your sleep will be sweet."
  },
  "ws-c6baeba0940c95ed40": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 40:13–16",
    "text": "For innumerable troubles surround me. My wrongs have caught up with me and I cannot see; they outnumber the hairs of my head, and my heart has failed me.\nBe willing to rescue me, Eternal One. Hurry to my help, Eternal One.\nMay those who seek to destroy my life be disgraced and put to shame together; may those who desire my harm turn back in humiliation.\nMay those who say to me, “Aha, aha!” be appalled at their own shame."
  },
  "ws-c6c3da419bfc404b2c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:31–32",
    "text": "The mouth of the righteous bears the fruit of wisdom; deceitful tongues will be cut off.\nThe lips of the righteous know what brings favor; the mouths of the wicked speak distortions."
  },
  "ws-c70f2346482b3e55b6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:5–6",
    "text": "so they can guard you from a woman outside your covenant, from a stranger with slippery words.\nI was looking out of my house through the lattice of my window."
  },
  "ws-c795ad38b691e527b5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 30:9–12",
    "text": "To you, Eternal One, I call, and I plead with my Sovereign:\nWhat gain is there in my blood, in my descent to the grave? Will dust thank you? Will it proclaim your truth?\nHear me, Eternal One, and be gracious to me; Eternal One, be my help.\nYou turned my mourning into dancing; you removed my sackcloth and clothed me in joy,"
  },
  "ws-c7aaa8f132bd75e93e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 57:9–12",
    "text": "Wake up, my kavod (glory)! Wake up, harp and lyre! I will awaken the dawn.\nI will thank You among the peoples, Adonai (Divine Sovereign); I will sing to You among the nations.\nFor Your chesed (steadfast love) is as great as the heavens, Your truth reaches the clouds.\nRise above the heavens, God; let Your kavod (glory) fill all the earth."
  },
  "ws-c8ff7ed6403e7c2dec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:25–26",
    "text": "You ignored all my counsel and wanted none of my correction.\nSo I too will laugh at your calamity and mock when terror comes upon you,"
  },
  "ws-c906fb8eef39436bc6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:7–8",
    "text": "When a wicked person dies, their hope perishes; expectations of power come to nothing.\nA righteous person is delivered from trouble, and a wrongdoer comes into their place."
  },
  "ws-c929305807d558060d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 49:21",
    "text": "Those who live in honor without understanding are like animals that perish."
  },
  "ws-c963a645a4313a6faa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 58:5–8",
    "text": "Their venom is like snake venom, like a deaf cobra that stops up its ears\nso it will not hear the voice of charmers, even the most skillful charmer.\nGod, break the teeth in their mouths; smash the fangs of the young lions, Eternal One!\nMay they dissolve like water flowing away; when they draw their bows, may their arrows be blunted."
  },
  "ws-c980dcd6d5755defd7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:29–32",
    "text": "Your God has commanded your strength. Show strength, God, in what You have done for us.\nBecause of Your sanctuary above Jerusalem, kings will bring You gifts.\nRebuke the beast of the reeds, the gathering of mighty bulls among the calves of the peoples, those who submit with pieces of silver. Scatter the peoples who delight in battles.\nNobles will come from Egypt; Cush will eagerly stretch out its hands to God."
  },
  "ws-c9b16b692c0d143919": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:25–26",
    "text": "Strength and dignity are her clothing; she laughs at the days to come.\nShe opens her mouth in chokhmah (wisdom), and torat chesed (teaching of lovingkindness) is on her tongue."
  },
  "ws-c9cdf08fc0c886c1a4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 58:1–4",
    "text": "For the music leader, to the tune of Do Not Destroy. A mikhtam (inscribed song) of David.\nAre you really silent when it comes to tzedek (justice)? Do you judge people fairly?\nNo, in your hearts you practice injustice; on the earth you weigh out the violence of your hands.\nThe wicked are estranged from the womb; those who speak falsehood go astray from birth."
  },
  "ws-c9eba12b73cd8e56a0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 5:13",
    "text": "For You bless the righteous, Eternal One, surrounding them with favor like a shield."
  },
  "ws-ca0c40500b3fb23003": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:45–48",
    "text": "You have put an end to his splendor and cast his throne to the earth.\nYou have cut short the days of his youth and covered him with shame. Selah.\nHow long, Eternal One? Will You hide forever? Will Your anger burn like fire?\nRemember how fleeting my life is. For what emptiness have You created all human beings?"
  },
  "ws-ca18688be94f482508": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 81:13–16",
    "text": "So I let them follow their stubborn hearts, walking according to their own counsels.\nIf only my people would listen to me, if Israel would walk in my ways!\nI would quickly subdue their enemies and turn my hand against their adversaries.\nThose who hate the Eternal would cringe before God, and their appointed fate would last forever."
  },
  "ws-ca1ab60f988eb57d55": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 50:21–23",
    "text": "You have done these things and I remained silent. You imagined I would be like you. I will rebuke you and lay it all before your eyes.\nUnderstand this, you who forget God, lest I tear you apart and there be no one to rescue you.\nWhoever offers todah (thanksgiving) as a sacrifice honors me; to the one who sets their way in order I will show God's deliverance."
  },
  "ws-ca68ce5394c4c07c07": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:7–8",
    "text": "The righteous know the legal rights of the poor; the wicked have no understanding of them.\nScoffers set a city aflame with anger; wise people turn anger aside."
  },
  "ws-cab1d6be116f28c650": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:27–28",
    "text": "Do not withhold good from those to whom it is due when it is within your power to act.\nDo not tell your neighbor, “Go away and come back; tomorrow I will give it,” when you have it with you now."
  },
  "ws-cab584d473a548354f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:19–21",
    "text": "Wisdom gives the wise more strength than ten rulers in a city.\nThere is no righteous person on earth who does good and never goes astray.\nDo not take to heart everything people say, lest you hear your servant curse you."
  },
  "ws-caf98fe097d0515d19": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:11–12",
    "text": "The wealth of the rich is their fortified city, a high wall in their imagination.\nBefore a collapse the human heart becomes proud; before honor comes humility."
  },
  "ws-cb68c9d5f3a2f24111": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:27–28",
    "text": "She watches over the ways of her household and does not eat the bread of idleness.\nHer children rise and call her fortunate; her husband also praises her:"
  },
  "ws-cb89ff14966a90fc4b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:9–10",
    "text": "Otherwise you will give your honor to others and your years to someone cruel.\nStrangers will be filled with the fruits of your strength, and your hard work will enrich another household."
  },
  "ws-cb9022f4f51ab590e9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:13–14",
    "text": "We'll find every kind of precious wealth and fill our houses with stolen goods.\nCast your lot in with us; we'll all share one purse.”"
  },
  "ws-cb919fe30e31c97929": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:25–28",
    "text": "They grumbled in their tents and did not listen to YHWH's voice.\nGod raised a hand in an oath to bring them down in the wilderness,\nAnd to scatter their descendants among the nations, dispersing them through the lands.\nThey attached themselves to Baal Peor and ate sacrifices offered to the dead."
  },
  "ws-cbd72a673d6ab80fce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:13–14",
    "text": "Kings favor just speech and love those who speak honestly.\nA king's wrath is a messenger of death; a wise person can appease it."
  },
  "ws-cc6d8e3deb05e381bb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:9–10",
    "text": "Otherwise, I might have more than enough and deny You, saying, “Who is the Divine?” Or I might become poor and steal, dishonoring the name of my God.\nDo not slander an enslaved person to their master, lest they curse you and you incur guilt."
  },
  "ws-cc90081095b4cc072e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:17–18",
    "text": "Someone burdened by the blood of another life will flee toward the pit; let no one give them support.\nWhoever walks with integrity will be delivered; someone whose ways are crooked will fall into one of them."
  },
  "ws-ccb0825b351c25cd06": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 132:1–4",
    "text": "A song of ascents. YHWH, remember David and all his hardships.\nHow he swore to YHWH, made a vow to the Mighty One of Jacob:\n“I will not enter the tent of my home or climb into my bed,\nI will not allow sleep to my eyes or drowsiness to my eyelids,"
  },
  "ws-ccda940758bd843702": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:161–164",
    "text": "Rulers persecute me without cause, yet my heart trembles before your word.\nI rejoice in your promise as one who finds a great treasure.\nI hate falsehood and find it repugnant; I love your Torah.\nSeven times a day I praise you for your just judgments."
  },
  "ws-cd136ec0fcf1684962": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:11–12",
    "text": "A dog returns to its vomit; a fool repeats their folly.\nHave you seen someone wise in their own eyes? There is more hope for a fool."
  },
  "ws-cd17b6b44954f1dc5d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 120:5–7",
    "text": "How painful that I live as a stranger in Meshech, that I dwell among the tents of Kedar!\nI have lived too long among people who hate shalom, peace.\nI am for peace; when I speak, they are for war."
  },
  "ws-cd3c5c583700504d48": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:25–28",
    "text": "There is the sea, vast and wide, teeming with countless creatures, small and great.\nThere the ships travel, and Leviathan, whom you formed to play in it.\nThey all look to you to give them food at the right time.\nYou give to them, they gather it; you open your hand, they are satisfied with good things."
  },
  "ws-cd72dd985e9d0959d6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:17–18",
    "text": "A trustworthy speaker tells what is just; a false witness spreads deception.\nReckless words pierce like swords; the language of the wise brings healing."
  },
  "ws-cd8ce3e3efff1f8ecb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 99:9",
    "text": "Exalt the Eternal our God and bow toward God's holy mountain, for the Eternal our God is holy."
  },
  "ws-cd935238d3ffcd3bd2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:27",
    "text": "there will be enough goat's milk for your food, your household's food, and the livelihood of your young women servants."
  },
  "ws-cdd5fab36c53f65231": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:25–28",
    "text": "God spoke and raised a storm wind that lifted the waves.\nThey rose toward the sky and plunged into the depths; their courage melted in danger.\nThey reeled and staggered like people drunk with wine; all their skill was swallowed up.\nThey cried out to YHWH in their distress, and God brought them out of their troubles."
  },
  "ws-ceb3188bc1e290280e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:23–24",
    "text": "A north wind brings rain; a secretive tongue brings angry faces.\nBetter to live on a corner of a roof than share a house with a quarrelsome wife."
  },
  "ws-cee242e1f21f2d7643": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 6:1–3",
    "text": "There is an evil I have seen under the sun, and it weighs heavily on humanity.\nGod may give someone wealth, possessions, and honor so that their nefesh (living self) lacks nothing it desires, yet not grant them the power to enjoy it. A stranger consumes it instead. This is hevel (vapor, fleeting breath), a painful affliction.\nA person may have a hundred children and live many years, but if their nefesh is never satisfied with goodness and they are not even given a burial, I say that a stillborn child is better off than they are."
  },
  "ws-cee97ceeb814fed6ce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 24:5–8",
    "text": "Such a person will receive blessing from the Eternal and vindication from the God of their deliverance.\nThis is the generation that seeks God, that seeks Your face: Jacob. Selah.\nLift up your heads, gates! Rise, ancient doorways, so the Sovereign of glory may enter.\nWho is this Sovereign of glory? The Eternal, mighty and strong, the Eternal, mighty in battle."
  },
  "ws-cf0058d152750f0951": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 23:5–6",
    "text": "You set a table before me in the presence of those who trouble me; You anoint my head with oil, my cup overflows.\nSurely goodness and chesed (steadfast love) will pursue me all the days of my life, and I will return to the house of the Eternal for length of days."
  },
  "ws-cf09fa1ab2087fa323": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:5–6",
    "text": "A wise person has strength; someone with knowledge increases their power.\nPlan carefully before waging war; deliverance comes through many advisers."
  },
  "ws-cf1f646cc5b5a463ee": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 9:9–12",
    "text": "God judges the world with tzedek (justice), judging peoples with fairness.\nThe Eternal One is a stronghold for the oppressed, a refuge in times of distress.\nThose who know Your name trust in You, for You have never abandoned those who seek You, Eternal One.\nSing to the Eternal One who dwells in Zion; proclaim God's deeds among the peoples."
  },
  "ws-cf3d6373ce1b3215d2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 22:21–24",
    "text": "Rescue my nefesh (life) from the sword, my one precious life from the grip of the dog.\nSave me from the lion's mouth; from the horns of wild oxen You have answered me.\nI will tell Your name to my siblings; in the midst of the assembly I will praise You.\nYou who stand in awe of the Eternal, offer praise! All descendants of Jacob, honor God; all descendants of Israel, stand in awe."
  },
  "ws-cf7ec8b91955613249": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 148:1–4",
    "text": "Hallelu-Yah! Praise YHWH from the heavens; praise God in the heights!\nPraise God, all the angels; praise God, all the heavenly hosts.\nPraise God, sun and moon; praise God, all shining stars.\nPraise God, highest heavens, and waters above the heavens."
  },
  "ws-d02f22503e453aa2a3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:15–16",
    "text": "Patience can persuade an official; a gentle tongue can break a bone.\nIf you find honey, eat only what you need, or you may have too much and vomit."
  },
  "ws-d071c255706655f780": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 16:5–8",
    "text": "The Eternal is my chosen portion and my cup; You hold my lot secure.\nThe boundary lines have fallen for me in pleasant places; a beautiful inheritance is mine.\nI bless the Eternal who counsels me; even at night my deepest being instructs me.\nI keep the Eternal before me always. With God at my right hand, I will not stumble."
  },
  "ws-d083fde32eda2c1869": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 74:21–23",
    "text": "Do not let the oppressed return in shame; let the poor and needy praise Your name.\nRise up, God, and plead Your own cause; remember the reproach fools heap upon You all day.\nDo not forget the voices of Your adversaries, the tumult of those who rise against You, mounting continually."
  },
  "ws-d089bdeaeb53dcd45b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 97:9–12",
    "text": "For you, Eternal One, are Most High over all the earth, raised far above all gods.\nYou who love the Eternal, hate evil! God guards the lives of the faithful and rescues them from the hand of the wicked.\nLight is sown for the righteous, and joy for the upright of heart.\nRejoice in the Eternal, righteous ones, and give thanks as you remember God's holiness."
  },
  "ws-d0ca2df22f3b3dd58d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 1:16–18",
    "text": "I said to myself, “Look, I have grown in wisdom beyond everyone who ruled Jerusalem before me. My heart has experienced much wisdom and knowledge.”\nI devoted myself to knowing wisdom, and to knowing madness and folly. I realized that this, too, is a pursuit of the wind.\nFor with great wisdom comes great frustration; those who increase their knowledge increase their pain."
  },
  "ws-d0da017b5d74cd23e9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 145:5–8",
    "text": "I will reflect on the magnificent splendor of your glory and on your wondrous deeds.\nThey will speak of the power of your awesome acts; I will tell of your greatness.\nThey will pour forth the memory of your abundant goodness and sing of your righteousness.\nYHWH is gracious and compassionate, slow to anger and abundant in chesed, lovingkindness."
  },
  "ws-d0f7d4e2e7229e058c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 45:9–12",
    "text": "All your garments are scented with myrrh, aloes, and cassia; from ivory palaces, stringed instruments gladden you.\nDaughters of kings are among your honored guests; at your right stands the queen, adorned with gold of Ophir.\nListen, daughter, look and incline your ear; forget your people and the house of your father.\nThe king will desire your beauty; he is your lord, so bow before him."
  },
  "ws-d1173b35ecb2ccb04d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:13–14",
    "text": "Even in laughter the heart can ache; joy may end in grief.\nThose who turn away in their hearts reap the fruit of their ways; good people are satisfied by their own deeds."
  },
  "ws-d151579c800dd6676b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 10:13–15",
    "text": "Their speech begins with foolishness and ends in harmful madness.\nFools multiply words. No one knows what will happen, and who can tell anyone what will happen after them?\nThe labor of fools exhausts them, for they do not even know the way into town."
  },
  "ws-d1600ee1dda93bdbda": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 124:5–8",
    "text": "Then the raging waters would have overwhelmed us.\nBlessed is YHWH, who did not give us as prey to their teeth.\nOur nefesh escaped like a bird from the hunters’ trap; the trap broke, and we escaped.\nOur help is in YHWH’s name, maker of heaven and earth."
  },
  "ws-d1645945de0419995b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 19:27–28",
    "text": "My child, stop listening to discipline and you will stray from words of knowledge.\nA malicious witness mocks justice; the mouths of wrongdoers swallow iniquity."
  },
  "ws-d1684d8b36b4f44697": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 60:9–12",
    "text": "Gilead is mine, and Manasseh is mine; Ephraim is the protection of my head, Judah my scepter.\nMoab is my washbasin; over Edom I cast my sandal. Cry out over me, Philistia.\nWho will lead me to the fortified city? Who will guide me as far as Edom?\nHave You not rejected us, God? You no longer go out with our armies."
  },
  "ws-d1a5d738807ac9c038": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:3–4",
    "text": "She has sent out her young women; she calls from the highest places in the city:\n“Whoever is inexperienced, turn in here!” To anyone lacking discernment she says,"
  },
  "ws-d1e083534d00f5e9d1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:21–24",
    "text": "I thank you for answering me and becoming my deliverance.\nThe stone the builders rejected has become the cornerstone.\nThis came from YHWH; it is wondrous in our eyes.\nThis is the day YHWH has made; let us delight and rejoice in it."
  },
  "ws-d2d954c7d1c14286c1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 29:19–20",
    "text": "An enslaved person cannot be corrected by words alone; they may understand and give no answer.\nHave you seen someone hasty in speech? There is more hope for a fool."
  },
  "ws-d302446c0bd19d02c4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 2:5–8",
    "text": "Then God speaks to them in anger, terrifying them in fury:\nI have installed My king on Zion, My holy mountain.\nLet me tell of the decree: the Eternal One said to me, 'You are My son; today I have given birth to you.'\nAsk Me, and I will give you nations as your inheritance, the farthest reaches of the earth as your possession."
  },
  "ws-d302bcb5c20cc75057": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 46:1–4",
    "text": "For the music leader. A song of the children of Korach, to the tune of Alamot.\nGod is our shelter and strength, a help readily found in times of distress.\nTherefore we will not be afraid though the earth changes and the mountains tumble into the heart of the seas.\nThough their waters roar and foam, though mountains tremble at their surging. Selah."
  },
  "ws-d328da9c0a0692fa23": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 50:5–8",
    "text": "Gather to me my faithful ones, those who make my brit (covenant) through sacrifice.\nThe heavens declare God's righteousness, for God is the judge. Selah.\nListen, my people, and I will speak; Israel, I will testify against you. I am God, your God.\nI do not rebuke you for your sacrifices; your burnt offerings are always before me."
  },
  "ws-d3ee2323498d30306c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 33:21–22",
    "text": "In God our hearts rejoice, for we trust in the holy name.\nMay your chesed (steadfast love), Eternal One, rest upon us as we place our hope in you."
  },
  "ws-d41f28407526dfba0e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 14:1–4",
    "text": "For the leader. Of David. Fools say in their hearts, 'There is no God.' They have become corrupt and do hateful deeds; no one does good.\nThe Eternal One looks down from heaven upon human beings, to see whether anyone has understanding and seeks God.\nEveryone has turned away; together they have grown corrupt. No one does good, not even one.\nDo all who cause harm have no understanding? They devour My people as they eat bread and never call upon the Eternal One."
  },
  "ws-d427bb48018eeb3963": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:17–18",
    "text": "They eat the bread of wickedness and drink the wine of violence.\nThe path of the righteous is like the glow of dawn, growing brighter and brighter until full daylight."
  },
  "ws-d4931be5b3b0fe7f59": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 116:13–16",
    "text": "I will lift the cup of deliverance and call on the name of YHWH.\nI will fulfill my vows to YHWH in the presence of all God's people.\nPrecious in the eyes of YHWH is the death of those who live with devotion.\nPlease, YHWH, I am your servant, the child of your female servant; you have loosened my bonds."
  },
  "ws-d4c3ce2940d56e6041": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 51:13–16",
    "text": "Do not cast me from Your presence, and do not take Your holy ruach (spirit) from me.\nRestore to me the joy of Your deliverance, and sustain me with a willing spirit.\nI will teach those who transgress Your ways, and those who sin will return to You.\nRescue me from bloodguilt, God of my deliverance; my tongue will sing of Your righteousness."
  },
  "ws-d4cfa118b2699387ab": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 9:10–12",
    "text": "Whatever your hand finds to do, do it with all your strength, for there is no action, planning, knowledge, or wisdom in sheol (realm of the dead), where you are going.\nAgain I saw under the sun that the race does not belong to the swift, the battle to the strong, food to the wise, wealth to the discerning, or favor to the knowledgeable. Time and chance overtake them all.\nFor people do not know their own time. Like fish caught in a cruel net, like birds caught in a snare, human beings are trapped in a time of trouble when it falls upon them suddenly."
  },
  "ws-d50abcf3a579fd2c17": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:17–18",
    "text": "When your enemy falls, do not rejoice; when they stumble, do not let your heart delight in it.\nThe Divine may see this, disapprove, and turn anger away from your enemy."
  },
  "ws-d5640711627b48745d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 116:1–4",
    "text": "I love YHWH, for God hears my voice, my pleas for mercy.\nGod has inclined an ear toward me; I will call out throughout my life.\nThe cords of death surrounded me; the constrictions of Sheol, the realm of the dead, caught me. I encountered distress and grief.\nI called on the name of YHWH: “Please, YHWH, rescue my nefesh, my life.”"
  },
  "ws-d5c4c67b75362c31fe": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 83:9–12",
    "text": "Assyria, too, has joined them, lending strength to the children of Lot. Selah.\nDo to them what You did to Midian, to Sisera and Jabin at the stream of Kishon,\nwho perished at En-dor and became dung for the soil.\nMake their nobles like Oreb and Zeeb, all their princes like Zebah and Zalmunna,"
  },
  "ws-d64d8125f7e2286001": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 44:13–16",
    "text": "You sell Your people for nothing and make no profit from their price.\nYou make us the object of our neighbors' scorn, mocked and derided by those around us.\nYou make us a byword among the nations, an object of head-shaking among peoples.\nAll day my disgrace is before me, and shame covers my face,"
  },
  "ws-d6d63d13a456ba9a37": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:17–18",
    "text": "A quick temper brings foolish actions; those who plot harm are hated.\nThe inexperienced inherit folly; the perceptive are crowned with knowledge."
  },
  "ws-d6f44517564cf24416": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:9–10",
    "text": "Those who slacken in their work are akin to those who destroy.\nThe name of Adonai is a strong tower; the righteous run to it and find safety."
  },
  "ws-d7830aff3ccd7453fc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 9:5–8",
    "text": "For You have upheld my cause and my judgment; You sat enthroned as a righteous judge.\nYou rebuked nations and destroyed the wicked; You erased their names forever.\nThe enemy has come to an end in perpetual ruins. You uprooted cities; their very memory has vanished.\nThe Eternal One remains enthroned forever; God has established the throne for justice."
  },
  "ws-d7b5f8b147896efbaf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:41–44",
    "text": "God split a rock, and water flowed; it ran through the dry land like a river.\nFor God remembered the sacred promise to Abraham, God's servant.\nGod brought out the people with joy, the chosen ones with songs of rejoicing.\nGod gave them the lands of nations; they inherited the fruit of other peoples' labor."
  },
  "ws-d7c8a5808a8fe157ce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 106:29–32",
    "text": "Their deeds provoked anger, and a plague broke out among them.\nThen Pinchas stood up and intervened, and the plague stopped.\nThis was counted as righteousness for him, from generation to generation, forever.\nThey provoked anger at the waters of Merivah, and Moses suffered because of them."
  },
  "ws-d848a9c55084a0ebd6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 26:9–12",
    "text": "Do not gather my life with those who do wrong, or my days with people who shed blood,\nwhose hands hold schemes and whose right hands are full of bribes.\nAs for me, I will walk with integrity; redeem me and be gracious to me.\nMy feet stand on level ground; in the assemblies I will bless the Eternal."
  },
  "ws-d8e9ca9331e647d7cc": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:1–2",
    "text": "Whoever loves musar (ethical discipline) loves knowledge; whoever hates correction is foolish.\nA good person finds favor with Adonai, who condemns those who devise harm."
  },
  "ws-d90941845ae14ce9f0": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:23–24",
    "text": "Watch over your mouth and tongue, and you guard your nefesh (living self) from trouble.\n‘Mocker’ is the name of the proud and arrogant one who acts in the fury of presumption."
  },
  "ws-d90de324527ee03676": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:3–4",
    "text": "Wrongdoing gives a person no firm footing; the roots of the righteous remain unshaken.\nAn eshet chayil (woman of strength) is her husband's crown; a wife who brings shame is decay in his bones."
  },
  "ws-d95ddae430f6b0c15a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 73:17–20",
    "text": "until I entered the sanctuaries of God and discerned their end.\nSurely You set them on slippery ground; You cast them down into ruin.\nHow suddenly they are devastated, swept away and consumed by terrors!\nLike a dream upon waking, Adonai (Divine Sovereign), when You awaken, You dismiss their image."
  },
  "ws-d965c5527b02790417": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:23–24",
    "text": "Above everything you guard, guard your heart, for the springs of life flow from it.\nPut away twisted speech and keep deceitful lips far from you."
  },
  "ws-d987f0333f162cb0d7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 26:23–24",
    "text": "Glowing lips and an evil heart are like a coating of silver dross on clay.\nSomeone who hates disguises it with their lips, while harboring deceit within."
  },
  "ws-da30ac26e92f9e562b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 103:1–4",
    "text": "Of David. Bless the Eternal, my nefesh (soul), and all that is within me, bless God's holy name.\nBless the Eternal, my soul, and do not forget all God's kindnesses.\nGod forgives all your wrongdoings and heals all your illnesses,\nredeems your life from the pit and crowns you with chesed (steadfast love) and compassion."
  },
  "ws-da6760ed841d8875cd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 146:5–8",
    "text": "Happy is the one whose help is the God of Jacob, whose hope is in YHWH their God.\nMaker of heaven and earth, the sea and all that is in them, who keeps faith forever.\nWho brings justice to the oppressed, gives food to the hungry; YHWH frees the imprisoned.\nYHWH opens the eyes of the blind; YHWH lifts up those who are bent down; YHWH loves the righteous."
  },
  "ws-da77170470bbdc1337": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 50:13–16",
    "text": "Do I eat the flesh of bulls or drink the blood of goats?\nOffer God todah (thanksgiving) as a sacrifice, and fulfill your vows to the Most High.\nCall upon me on a day of distress; I will rescue you and you will honor me.\nBut to the wicked, God says: What right have you to recite my statutes or carry my brit (covenant) upon your lips?"
  },
  "ws-dabdb0b8b93d284d77": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:19–20",
    "text": "Better to live in the wilderness than with a quarrelsome, angry wife.\nPrecious stores and oil are kept in a wise person's home; a fool consumes them all."
  },
  "ws-dac1ec2082d14c0286": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:25–27",
    "text": "I turned my heart toward knowing, exploring, and seeking wisdom and an explanation, to understand wickedness as folly and foolishness as madness.\nI found more bitter than death the woman who is a trap, whose heart is a net and whose hands are chains. The one who is pleasing to God escapes her, while the one who goes astray is caught by her.\nSee, this is what I found, says Kohelet, adding one thing to another to arrive at an account."
  },
  "ws-dac6008e1e7a9a1209": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 80:9–12",
    "text": "You brought a vine out of Egypt; You drove out nations and planted it.\nYou cleared a place before it, and it took deep root and filled the land.\nThe mountains were covered with its shade, and its branches were like mighty cedars.\nIt sent its branches as far as the sea, and its shoots as far as the River."
  },
  "ws-dbe65e30929f12c435": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:33–35",
    "text": "I will sing to the Eternal as long as I live; I will make music to my God while I exist.\nMay my meditation be pleasing to God; I will rejoice in the Eternal.\nMay sinners disappear from the earth and the wicked be no more. Bless the Eternal, my soul! Halleluyah (praise Yah)!"
  },
  "ws-dbefb513898dc1592e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 72:17–20",
    "text": "May his name endure forever; may his name flourish as long as the sun shines. May all nations bless themselves through him and call him happy.\nBlessed is the Eternal God, the God of Israel, who alone does wonders.\nBlessed is the name of God's kavod (glory) forever; may God's glory fill the entire earth. Amen and amen.\nThe prayers of David, son of Jesse, have ended."
  },
  "ws-dc022219702aca6450": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:173–176",
    "text": "May your hand be ready to help me, for I have chosen your precepts.\nI long for your deliverance, YHWH, and your Torah is my delight.\nMay my nefesh live and praise you, and may your judgments help me.\nI have wandered like a lost sheep; seek your servant, for I have not forgotten your mitzvot."
  },
  "ws-dc089fe2d8a86aa892": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 60:1–4",
    "text": "For the music leader, to the tune of Lily of Testimony. A mikhtam (inscribed song) of David, for teaching.\nWhile he fought Aram-Naharaim and Aram-Zobah, and Joab returned and struck down twelve thousand in Edom in the Valley of Salt.\nGod, You have rejected us and broken through our defenses; You were angry. Restore us!\nYou shook the earth and split it open; heal its fractures, for it is tottering."
  },
  "ws-dcb1528c90998eff3a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:9–12",
    "text": "You set a boundary they could not cross, so they would not return to cover the earth.\nYou send springs flowing into streambeds; they run between the mountains.\nThey give drink to every creature of the field; wild donkeys quench their thirst.\nBeside them the birds of the heavens dwell; from among the branches they sing."
  },
  "ws-dcf3ec861afa615614": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 145:1–4",
    "text": "A song of praise by David. I will exalt you, my God, my sovereign, and bless your name forever and ever.\nEvery day I will bless you and praise your name forever and ever.\nGreat is YHWH, worthy of abundant praise; God's greatness is beyond searching out.\nGeneration after generation will celebrate your works and tell of your mighty deeds."
  },
  "ws-dd0687950a8400d9aa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:1–2",
    "text": "A good name is more desirable than great wealth; favor is worth more than silver or gold.\nThe rich and the poor meet together; YHWH is the maker of them all."
  },
  "ws-dd4cfd85b55a702457": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:22–24",
    "text": "Your heart knows well that you yourself have cursed others many times.\nI tested all this with wisdom. I said, “I will become wise,” yet wisdom was far from me.\nWhat has been is far away and deep, very deep. Who can discover it?"
  },
  "ws-dd8cb2aba8be207a03": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 74:13–16",
    "text": "With Your strength You broke apart the sea; You shattered the heads of the sea monsters upon the waters.\nYou crushed the heads of Leviathan; You gave it as food to the inhabitants of the wilderness.\nYou split open springs and torrents; You dried up mighty rivers.\nYours is the day, and Yours is the night; You established the luminaries and the sun."
  },
  "ws-dda03b5f8a9a2c7d4b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:15–16",
    "text": "A discerning heart acquires knowledge; the ear of the wise seeks knowledge.\nA person's gift opens a way for them and brings them before influential people."
  },
  "ws-ddd45c5a4c571a9db7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 61:5–8",
    "text": "Let me dwell in Your tent forever, taking refuge in the shelter of Your wings. Selah.\nFor You, God, have heard my vows; You have given me the inheritance of those who stand in awe of Your name.\nAdd days to the king's days; may his years stretch through generation after generation.\nMay he sit forever in God's presence; appoint chesed (steadfast love) and truth to guard him."
  },
  "ws-ddee79a37e920c4fe3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 125:5",
    "text": "As for those who turn aside onto crooked paths, YHWH will lead them away with those who cause harm. Shalom upon Israel."
  },
  "ws-de0151a2f7cb9c1c5d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 128:1–4",
    "text": "A song of ascents. Happy is everyone who lives in awe of YHWH and walks in God's ways.\nWhen you eat from the labor of your own hands, you will be happy, and things will be good for you.\nYour wife will be like a fruitful vine within your home, your children like olive saplings around your table.\nThis is how a person who reveres YHWH will be blessed."
  },
  "ws-de2da790dd09f23544": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:16–18",
    "text": "For the wise and the foolish alike are eventually forgotten. In the days to come everything will be forgotten. How is it that the wise die just as the foolish do?\nI came to hate life, because the deeds done under the sun weighed bitterly on me. Everything is hevel (vapor, fleeting breath), a pursuit of the wind.\nI came to hate all the work I did under the sun, because I would have to leave it to the person who comes after me."
  },
  "ws-de463ca851ffce2273": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 31:13–16",
    "text": "I have been forgotten, erased from hearts like someone who has died; I have become like a lost vessel.\nI heard the slander of many, terror on every side, as they plotted together against me and schemed to take my life.\nYet I trust in you, Eternal One. I say, You are my God.\nMy times are in your hand; rescue me from my enemies and those who pursue me."
  },
  "ws-de488fa525d61874cd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 5:19",
    "text": "For they will dwell little on the passing days of their lives, because God keeps them occupied with joy in their hearts."
  },
  "ws-de4d33d15038d6f821": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 27:3–4",
    "text": "A stone is heavy and sand burdensome, but a fool's provocation is heavier than both.\nFury is cruel and anger overwhelming; who can stand before jealousy?"
  },
  "ws-de72ee7bbdd639238a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:23–24",
    "text": "Turn toward my correction. Look, I will pour out my ruach (spirit) to you and make my words known to you.\nI called and you refused. I stretched out my hand, but no one paid attention."
  },
  "ws-de9117fe2ec588e9d2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 104:21–24",
    "text": "Young lions roar for prey and seek their food from God.\nThe sun rises, they gather in and lie down in their dens.\nHuman beings go out to their work, to their labor until evening.\nHow numerous are your works, Eternal One! In chokhmah (wisdom) you have made them all; the earth is filled with your creatures."
  },
  "ws-dea7e74ed84e4ac29a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 31:21–24",
    "text": "You hide them in the shelter of your presence from people's schemes; you protect them in a sukkah (shelter) from the quarrel of tongues.\nBlessed is the Eternal, who showed me wondrous chesed (steadfast love) in a besieged city.\nIn my panic I said, I have been cut off from your sight. Yet you heard my pleas when I cried to you for help.\nLove the Eternal, all you faithful ones. The Eternal protects those who are trustworthy and repays the arrogant abundantly."
  },
  "ws-dec8f28ef04301df30": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:7–8",
    "text": "I saw among the inexperienced, among the young people, a youth who lacked discernment.\nHe crossed the marketplace near her corner and stepped along the road toward her house,"
  },
  "ws-dee5c72de59c8abd14": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:33–34",
    "text": "Your eyes will see strange things, and your heart will utter twisted words.\nYou will feel as though you are lying in the middle of the sea, or on top of a ship's mast."
  },
  "ws-dee8b33c946f7b0486": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:25–26",
    "text": "Do not let your heart turn toward her ways; do not wander down her paths.\nFor she has brought many down, and the number of those she has killed is immense."
  },
  "ws-deeb64f1f44a310aff": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 80:17–20",
    "text": "It is burned with fire, cut down; they perish at the rebuke of Your face.\nMay Your hand be upon the person at Your right hand, upon the human being You strengthened for Yourself.\nThen we will not turn back from You. Give us life, and we will call upon Your name.\nEternal One, God of heavenly hosts, restore us; let Your face shine upon us, and we will be saved."
  },
  "ws-def589670fb420f793": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:1–2",
    "text": "Does Chochmah (Wisdom) not call out? Does Understanding not raise her voice?\nShe stands at the high places along the road, at the crossroads."
  },
  "ws-df0bfebf902762fe67": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 42:1–4",
    "text": "For the music leader. A maskil (reflective song) of the children of Korach.\nAs a deer longs for streams of water, so my nefesh (living self) longs for You, God.\nMy nefesh (living self) thirsts for God, for the living God. When will I come and see the face of God?\nMy tears have been my bread day and night, as people ask me all day, “Where is your God?”"
  },
  "ws-df60473c3c6c930796": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 62:13",
    "text": "And Yours, Adonai (Divine Sovereign), is chesed (steadfast love), for You repay each person according to their deeds."
  },
  "ws-df72580267711619ad": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:13–15",
    "text": "I saw that wisdom has an advantage over folly, just as light has an advantage over darkness.\nThe wise have eyes in their heads; fools walk in darkness. Yet I also realized that the same fate overtakes them all.\nI said to myself, “The fate of the fool will overtake me, too. Why, then, have I become so wise?” I said in my heart that this, too, is hevel (vapor, fleeting breath)."
  },
  "ws-dff10ad5f13c177ba2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:19–20",
    "text": "Truthful speech endures; a lying tongue lasts only a moment.\nDeceit lives in the hearts of those who plot harm; joy belongs to those who counsel shalom (peace)."
  },
  "ws-e020a2838484119ffa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:29–32",
    "text": "They ate and were thoroughly satisfied; God brought them what they craved.\nBut their cravings had not passed, and their food was still in their mouths,\nwhen God's anger rose against them, striking down the strongest among them and felling the young men of Israel.\nDespite all this, they continued to sin and did not believe in God's wonders."
  },
  "ws-e02a37e91951aa0912": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:27–28",
    "text": "when your terror comes like a catastrophe and your disaster sweeps in like a storm, when distress and anguish surround you.\nThen they will call to me and I will not answer; they will search for me and will not find me."
  },
  "ws-e02b55ea8b1e76cc76": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 47:9–10",
    "text": "God reigns over the nations; God sits upon the holy throne.\nThe nobles of the peoples gather with the people of the God of Abraham, for the guardians of the earth belong to God, who is greatly exalted."
  },
  "ws-e04de813e2d24efe16": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 91:5–8",
    "text": "You need not fear the terror of night or the arrow flying by day,\nthe plague that moves through darkness or the destruction that strikes at noon.\nA thousand may fall at your side, ten thousand at your right hand; it will not come near you.\nYou will only look on with your own eyes and see the consequences of the wrongdoers’ actions."
  },
  "ws-e0fa38701588959714": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 87:5–7",
    "text": "And of Zion it will be said, “This one and that one were born in her,” and the Most High will establish her.\nThe Eternal will count, when registering the peoples: “This one was born there.” Selah.\nSingers and dancers alike say, “All my springs are in you.”"
  },
  "ws-e136982f83caaf9f88": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 139:1–4",
    "text": "For the leader, a psalm of David. YHWH, you have searched me and you know me.\nYou know when I sit and when I rise; from far away you understand my thoughts.\nYou sift through my journey and my resting place; you are familiar with all my ways.\nBefore a word is even on my tongue, YHWH, you know it completely."
  },
  "ws-e13d7696d3e7a4f84b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:23–24",
    "text": "Carrying out a wicked scheme is sport to a fool; wisdom is a delight to someone with understanding.\nWhat a wrongdoer fears will come upon them, while the desires of the righteous will be granted."
  },
  "ws-e1402834e03e67151d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 27:1–4",
    "text": "Of David. The Eternal is my light and my deliverance; whom should I fear? The Eternal is the stronghold of my life; whom should I dread?\nWhen evildoers came close to devour my flesh, my adversaries and enemies stumbled and fell.\nEven if an army camps against me, my heart will not fear. Even if war rises against me, I will still trust.\nOne thing I have asked of the Eternal; this is what I seek: to live in the house of the Eternal all the days of my life, to behold the divine beauty and seek insight in the sanctuary."
  },
  "ws-e1b5238bd34f8e8dce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 135:17–20",
    "text": "They have ears but cannot hear; there is no ruach, breath, in their mouths.\nTheir makers will become like them, as will all who trust in them.\nHouse of Israel, bless YHWH; house of Aaron, bless YHWH.\nHouse of Levi, bless YHWH; all who revere YHWH, bless YHWH."
  },
  "ws-e28d5de940c627da04": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 109:1–4",
    "text": "For the music director, a psalm of David. God of my praise, do not remain silent.\nFor wicked and deceitful mouths have opened against me; they speak to me with lying tongues.\nThey surround me with words of hatred and attack me without cause.\nIn return for my love they accuse me, while I give myself to tefillah, prayer."
  },
  "ws-e30189624727c1bf46": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:41–44",
    "text": "Again they tested God and provoked the Holy One of Israel.\nThey did not remember God's hand, the day God redeemed them from the adversary,\nwhen God set signs in Egypt and wonders in the fields of Zoan.\nGod turned their rivers into blood, so they could not drink from their streams."
  },
  "ws-e310a110e3eb582bd3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 7:17–18",
    "text": "The trouble they caused returns upon their own heads; their violence falls upon their own crowns.\nI will thank the Eternal One for divine righteousness and sing to the name of the Eternal One, Most High."
  },
  "ws-e3294731f5e217f024": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:5–6",
    "text": "The thoughts of the righteous are just; schemes of the wicked are deceitful.\nThe words of wrongdoers lie in wait for blood; the speech of the upright rescues them."
  },
  "ws-e355bab43d1e19902b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:7–8",
    "text": "Now, children, listen to me; do not turn aside from the words of my mouth.\nKeep your way far from her and do not approach the entrance of her house."
  },
  "ws-e3860a921c2ccdaca4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:1–2",
    "text": "Wine makes a mocker of you; strong drink makes you rowdy. Anyone led astray by it will gain no wisdom.\nThe terror of a king is a young lion's roar; whoever provokes him endangers their own life."
  },
  "ws-e38fdbb35e9bbc63e1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:23–24",
    "text": "For YHWH will plead their case and take the life of those who plunder them.\nDo not befriend a hot-tempered person or associate with someone given to rage."
  },
  "ws-e395c2979033e1c97a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:21–22",
    "text": "With her abundant persuasion she turned him aside; the smoothness of her speech swept him away.\nSuddenly he followed her, like an ox going to slaughter, like a fool led in fetters toward punishment,"
  },
  "ws-e3a074afeaab4cdcc6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:16–18",
    "text": "Do not be excessively righteous or make yourself overly wise. Why bring ruin upon yourself?\nDo not be excessively wicked, and do not act foolishly. Why die before your time?\nIt is good to hold on to one and not let go of the other, for those who stand in awe of God will come through them all."
  },
  "ws-e3ef4aff39db1d1687": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:21–24",
    "text": "You rebuke the arrogant, those under a curse who stray from your mitzvot.\nRoll away the mockery and contempt from me, for I have safeguarded your testimonies.\nEven while rulers sit and speak against me, your servant meditates on your statutes.\nYour testimonies are my delight and my counselors."
  },
  "ws-e3ef83b0968db8e3f8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 30:1–4",
    "text": "A psalm, a song for the dedication of the house, of David.\nI will lift you high, Eternal One, for you drew me up and did not let my enemies rejoice over me.\nEternal One, my God, I cried to you for help and you healed me.\nEternal One, you brought my nefesh (living self) up from Sheol (the realm of the dead); you kept me alive from among those descending into the pit."
  },
  "ws-e4719436ccb654c1f7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 76:1–4",
    "text": "For the music leader, with stringed instruments. A psalm of Asaph, a song.\nGod is known in Judah; God's name is great in Israel.\nGod's sukkah (shelter) is in Salem, and God's dwelling place in Zion.\nThere God broke the flaming arrows of the bow, the shield, the sword, and the instruments of war. Selah."
  },
  "ws-e4a0b4fa315ea795cd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:19–20",
    "text": "A fulfilled desire is sweet to the nefesh (self); fools detest turning away from harm.\nWalk with wise people and grow wise; keep company with fools and suffer harm."
  },
  "ws-e4f63ce5524aff0ff6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:13–14",
    "text": "Happy are those who find wisdom and those who gain understanding.\nHer yield is better than the profit of silver, and her return better than gold."
  },
  "ws-e4ff2c5d91d667addb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:10–12",
    "text": "I denied my eyes nothing they asked for; I kept my heart from no enjoyment. My heart rejoiced in all my work, and this was my share of all that work.\nThen I turned to look at everything my hands had made and all the effort I had spent making it. Everything was hevel (vapor, fleeting breath), a pursuit of the wind. There was no lasting gain under the sun.\nI turned to look at wisdom, madness, and folly. What can the one who comes after the king do, beyond what has already been done?"
  },
  "ws-e52fdc267ea7d4e06c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:15–16",
    "text": "There is gold and an abundance of precious stones, but lips that speak with knowledge are a rare treasure.\nTake the garment of someone who guarantees a stranger's debt; hold it as a pledge on behalf of an unfamiliar woman."
  },
  "ws-e542afb70f3da4d225": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 98:5–8",
    "text": "Make music to the Eternal with the lyre, with the lyre and the sound of singing.\nWith trumpets and the sound of the shofar (ram's horn), shout joyfully before the Sovereign, the Eternal.\nLet the sea roar and all that fills it, the world and those who dwell in it.\nLet the rivers clap their hands; let the mountains sing together for joy"
  },
  "ws-e5f0a2c84c75a27176": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 80:5–8",
    "text": "Eternal One, God of heavenly hosts, how long will You burn with anger at the prayer of Your people?\nYou have fed them the bread of tears and given them tears to drink in abundance.\nYou make us an object of contention for our neighbors, and our enemies laugh among themselves.\nGod of heavenly hosts, restore us; let Your face shine upon us, and we will be saved."
  },
  "ws-e5ff573ac9094ea602": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:5–6",
    "text": "Counsel in the human heart is deep water; a discerning person draws it up.\nMany people proclaim their own chesed (faithful kindness), but who can find someone truly trustworthy?"
  },
  "ws-e6025a50ca3b5442d1": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:13–14",
    "text": "Those who conceal their wrongs will not prosper; those who acknowledge and abandon them will receive compassion.\nFortunate is the person who remains watchful with reverence; whoever hardens their heart will fall into trouble."
  },
  "ws-e607eed91a61f7013b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:29–30",
    "text": "The way of Adonai is a stronghold for those of integrity, and a ruin for those who practice harm.\nThe righteous will not be shaken forever; the wicked will not dwell in the land."
  },
  "ws-e6138f0336c4b92a7c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 149:9",
    "text": "To carry out upon them the judgment written; this is an honor for all God's faithful ones. Hallelu-Yah!"
  },
  "ws-e6421cbbbc3d180d3c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:17–18",
    "text": "I love those who love me; those who seek me eagerly will find me.\nRiches and honor are with me, enduring wealth and righteousness."
  },
  "ws-e648e5893e1c50bb61": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:29–30",
    "text": "Because they hated knowledge and did not choose awe of Adonai,\nthey rejected my advice and spurned every correction."
  },
  "ws-e687d744ebe05022f5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 126:1–4",
    "text": "A song of ascents. When YHWH restored Zion’s fortunes, we were like people dreaming.\nOur mouths filled with laughter, our tongues with joyful song. Then the nations said, “YHWH has done great things for these people.”\nYHWH has done great things for us; we rejoiced.\nRestore our fortunes, YHWH, like streams filling the dry channels of the Negev."
  },
  "ws-e712e14f491b96bb9f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 113:9",
    "text": "God gives the woman without children a home as a joyful mother of children. Hallelu-Yah!"
  },
  "ws-e806580cba4c76301c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 28:9",
    "text": "Save your people and bless your inheritance; shepherd them and carry them forever."
  },
  "ws-e82c3872d2e694098c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:13–16",
    "text": "You created north and south; Tabor and Hermon sing for joy in Your name.\nYours is an arm of gevurah (strength); Your hand is strong, Your right hand raised high.\nTzedek (righteousness) and justice are the foundation of Your throne; chesed (steadfast love) and truth go before You.\nHappy are the people who know the teruah (joyful shofar call); Eternal One, they walk in the light of Your presence."
  },
  "ws-e856eee35772e4e5cb": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 41:9–12",
    "text": "“Something deadly has taken hold of this person, and now that they lie down, they will never rise again.”\nEven my close friend, whom I trusted and who ate my bread, has raised their heel against me.\nBut You, Eternal One, show me grace and raise me up, and I will repay them.\nBy this I know that You delight in me: my enemy does not shout in triumph over me."
  },
  "ws-e8a1f2646c7ce5bec3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:19–20",
    "text": "An offended sibling is harder to approach than a fortified city; disputes are like the bars of a palace.\nThe fruit of a person's words fills their stomach; the harvest of their speech satisfies them."
  },
  "ws-e8c465aac7b862ee1d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 36:1–4",
    "text": "For the music leader. Of David, servant of the Eternal.\nRebellion speaks to the wicked within my heart: there is no awe of God before their eyes.\nFor they flatter themselves in their own eyes, too much to discover and hate their wrongdoing.\nThe words of their mouths are harmful and deceitful; they have ceased to act wisely or do good."
  },
  "ws-e8dd971c86802371f3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 146:1–4",
    "text": "Hallelu-Yah! Praise YHWH, my nefesh, my soul.\nI will praise YHWH throughout my life; I will sing to my God as long as I live.\nDo not put your trust in powerful people, in mortals who cannot save.\nTheir ruach, breath, departs; they return to the soil, and on that day their plans perish."
  },
  "ws-e91cf535fa6ef1a709": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 23:17–18",
    "text": "Do not let your heart envy those who do wrong; live in awe of YHWH all day long.\nFor surely there is a future, and your hope will not be cut off."
  },
  "ws-e99776e7476c5fae16": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 8:27–28",
    "text": "I was there when God established the heavens, when God traced the horizon on the face of the deep,\nwhen God made the skies firm above, when the springs of the deep grew strong,"
  },
  "ws-e9c4df0eef212edb36": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:9–10",
    "text": "They are a graceful wreath for your head and necklaces for your throat.\nMy child, if wrongdoers entice you, do not consent."
  },
  "ws-e9d361ffde23f995db": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 10:13–16",
    "text": "Why do the wicked revile God, saying in their hearts, 'You will not call me to account'?\nYou have seen. You look upon trouble and grief and take it into Your hands. The helpless entrust themselves to You; You have been the helper of the orphan.\nBreak the power of the wicked and the evildoer; call their wickedness to account until none remains.\nThe Eternal One is Sovereign forever and ever; nations have vanished from God's land."
  },
  "ws-e9e3e95b68cd17b3ef": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:17–20",
    "text": "Why do you gaze enviously, mountains of many peaks, at the mountain God desired as a dwelling? The Eternal will dwell there forever.\nThe chariots of God are myriads, thousands upon thousands; Adonai (Divine Sovereign) is among them, Sinai in holiness.\nYou ascended on high, took captives, and received gifts among people, even from the rebellious, so that Yah, God, might dwell there.\nBlessed is Adonai (Divine Sovereign), day after day, carrying our burden for us, the God of our deliverance. Selah."
  },
  "ws-e9e584ecc0dbde4272": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 105:13–16",
    "text": "They traveled from nation to nation, from one kingdom to another people.\nGod allowed no one to oppress them and rebuked kings on their behalf:\n“Do not touch my anointed ones; do no harm to my prophets.”\nGod summoned famine over the land and broke every support of bread."
  },
  "ws-e9e7fb23b4655fe3fa": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 11:1–4",
    "text": "For the leader. Of David. In the Eternal One I have taken refuge. How can you tell me, 'Flee to your mountain like a bird'?\nFor look, the wicked draw their bows, set arrows on the strings, to shoot from the darkness at the upright of heart.\nWhen the foundations are destroyed, what can the righteous do?\nThe Eternal One is in the holy sanctuary; God's throne is in heaven. The divine eyes see and examine humankind."
  },
  "ws-e9ec27fa5727c7ab78": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 47:1–4",
    "text": "For the music leader. A psalm of the children of Korach.\nClap your hands, all peoples; cry out to God with voices of joy.\nFor the Eternal, the Most High, is awe-inspiring, a great Sovereign over all the earth.\nGod subdues peoples beneath us and nations beneath our feet."
  },
  "ws-ea92fee467119884ec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 139:13–16",
    "text": "For you formed my innermost organs; you knit me together in my mother’s womb.\nI thank you because I am made with awe and wonder; your works are wonderful, and my nefesh knows it well.\nMy frame was not hidden from you when I was made in secret, woven in the depths of the earth.\nYour eyes saw my golem, my unformed body; in your book all my days were written, formed before any of them had come to be."
  },
  "ws-eaf28e5b78bcf8988f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 131:1–3",
    "text": "A song of ascents, of David. YHWH, my heart is not proud, my eyes are not raised in arrogance; I do not involve myself in things too great or wonderful for me.\nI have settled and quieted my nefesh like a weaned child resting against its mother; my soul within me is like a weaned child.\nIsrael, hope in YHWH, from now and forever."
  },
  "ws-eb3583bc84f92932c8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 22:25–26",
    "text": "You may learn their ways and set a trap for your own nefesh (living self).\nDo not be among those who shake hands on a pledge and guarantee other people's debts."
  },
  "ws-eb4f64748971401b36": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 31:9–12",
    "text": "You have not handed me over to my enemy; you have set my feet in an open space.\nBe gracious to me, Eternal One, for I am in distress. My eyes, my soul and my body are worn out with grief.\nMy life is spent in sorrow and my years in sighing; my strength fails because of my wrongdoing, and my bones grow weak.\nAll my enemies mock me; I am a disgrace to my neighbors and a source of fear to those who know me. People who see me in the street flee from me."
  },
  "ws-eb5de3fe5802f208fe": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 18:29–32",
    "text": "You light my lamp; the Eternal, my God, brightens my darkness.\nWith You I can charge a troop; with my God I can leap over a wall.\nGod's way is whole; the word of the Eternal is refined and a shield for everyone who takes refuge in God.\nFor who is God apart from the Eternal? Who is a rock other than our God?"
  },
  "ws-eb6b91c39a393029e8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:13–14",
    "text": "She seeks out wool and flax and works willingly with her hands.\nShe is like merchant ships, bringing her food from far away."
  },
  "ws-eba01a75349879f594": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:9–10",
    "text": "The light of the righteous shines joyfully; the lamp of the wicked goes out.\nArrogance breeds conflict; wisdom belongs to those who seek counsel."
  },
  "ws-ebb49b7957eda05131": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 75:1–4",
    "text": "For the music leader, to the tune of Do Not Destroy. A psalm of Asaph, a song.\nWe thank You, God, we thank You. Your name is near; people recount Your wonders.\nWhen I choose the appointed time, I will judge with fairness.\nThe earth and all its inhabitants melt away; I myself have established its pillars. Selah."
  },
  "ws-ebdd249b46d0bc4f36": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:15–16",
    "text": "Doing justice brings joy to the righteous and terror to those who practice wrongdoing.\nAnyone who wanders from the path of understanding will come to rest among the shades of the dead."
  },
  "ws-ebe14b10c8105586d7": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 33:1–4",
    "text": "Sing with joy in the Eternal, you righteous ones; praise befits those who are upright.\nGive thanks to the Eternal with the lyre; make music to God on the ten-stringed harp.\nSing to God a new song; play skillfully with a joyful shout.\nFor the word of the Eternal is upright, and all God's work is done with faithfulness."
  },
  "ws-ec0f45d577abfa9db6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:17–18",
    "text": "An eye that mocks a father and scorns obedience to a mother will be picked out by ravens of the valley and eaten by young eagles.\nThree things are too wonderful for me, and four I cannot fathom:"
  },
  "ws-ec1ced8050a006cd99": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 32:1–4",
    "text": "Of David. A teaching psalm. Happy is the one whose transgression is lifted away, whose sin is covered.\nHappy is anyone whose wrongdoing the Eternal does not count against them and whose spirit holds no deceit.\nWhen I kept silent, my bones wore away as I cried out all day.\nDay and night your hand weighed on me; my vitality dried up in the summer heat. Selah."
  },
  "ws-ec31e3849d1797c052": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 70:1–4",
    "text": "For the music leader. Of David, for remembrance.\nGod, rescue me; Eternal One, hurry to my help!\nMay those who seek my life be disgraced and put to shame; may those who desire my harm turn back in humiliation.\nMay those who say, “Aha, aha!” turn back because of their own shame."
  },
  "ws-ec3cbd05089a950a87": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:21–22",
    "text": "For every person's ways are before the eyes of Adonai; God weighs all their paths.\nThe wrongdoer's own iniquities entrap them; they are caught in the cords of their own wrongdoing."
  },
  "ws-ec48320824b0b689b9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:17–20",
    "text": "In Your name they rejoice all day, and through Your righteousness they are lifted up.\nFor You are the splendor of their strength, and by Your favor our horn (symbol of strength) rises.\nFor our shield belongs to the Eternal, and our king to the Holy One of Israel.\nThen You spoke in a vision to Your faithful ones: I have placed help upon a mighty one; I have raised up a young man from among the people."
  },
  "ws-ec780d10518884d868": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 83:5–8",
    "text": "They say, “Come, let us wipe them out as a nation, so the name of Israel will no longer be remembered.”\nFor with one heart they conspire together; they make a brit (covenant) against You:\nthe tents of Edom and the Ishmaelites, Moab and the Hagrites,\nGebal, Ammon and Amalek, Philistia with the inhabitants of Tyre."
  },
  "ws-ecc60ba4385ce3871b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:13–14",
    "text": "Trouble will not depart from the house of those who repay good with harm.\nThe beginning of a quarrel is water bursting through a dam; leave it before the dispute breaks loose."
  },
  "ws-ed84247d82dfa45b76": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 57:5–8",
    "text": "My life is among lions; I lie among those who burn with violence, people whose teeth are spears and arrows, whose tongues are sharp swords.\nRise above the heavens, God; let Your kavod (glory) fill all the earth.\nThey prepared a net for my steps, and my nefesh (living self) bowed down. They dug a pit before me and fell into it themselves. Selah.\nMy heart is steadfast, God, my heart is steadfast. I will sing and make music."
  },
  "ws-edafde8c50b621a2f6": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 28:1–4",
    "text": "Of David. To you, Eternal One, I call. My rock, do not be deaf to me; if you remain silent, I will be like those descending into the pit.\nHear my pleas when I cry to you, when I lift my hands toward your innermost sanctuary.\nDo not drag me away with evildoers and those who cause harm, who speak shalom (peace) to their neighbors while harboring evil in their hearts.\nGive them what their deeds deserve, according to the harm they have done. Give them the consequences of their own actions; repay them in kind."
  },
  "ws-edc4da54515f9d9dde": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 5:10–12",
    "text": "When wealth increases, so do those who consume it. What advantage is there to its owners beyond seeing it with their own eyes?\nThe sleep of workers is sweet, whether they eat little or much. The abundance of the wealthy gives them no rest.\nThere is a grievous wrong I have seen under the sun: wealth hoarded by its owner to their own harm."
  },
  "ws-ee232b8b09379a29b2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:11–12",
    "text": "Wealth gained through hevel (empty pursuits) dwindles; gathering little by little makes it grow.\nHope deferred makes the heart sick; a desire fulfilled is an etz chayim (tree of life)."
  },
  "ws-ee6185fa79b7518402": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 35:17–20",
    "text": "Adonai (Divine Sovereign), how long will You watch? Rescue my life from their destruction, my only life from young lions.\nI will thank You in a great assembly and praise You among a vast people.\nDo not let those who are my enemies without reason rejoice over me; do not let those who hate me without cause wink at one another.\nFor they do not speak shalom (peace); they devise deceitful words against those who live quietly in the land."
  },
  "ws-eea2918b4e3115df8e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 3:5–8",
    "text": "I cry aloud to the Eternal One, who answers me from the holy mountain. Selah.\nI lay down and slept; I woke because the Eternal One sustains me.\nI will not fear tens of thousands of people who have surrounded me.\nRise, Eternal One! Rescue me, my God! You have struck all my enemies on the cheek and broken the teeth of the wicked."
  },
  "ws-eea60f5c188c1d7c34": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 135:13–16",
    "text": "YHWH, your name endures forever; YHWH, your remembrance from generation to generation.\nYHWH will vindicate God's people and have compassion on God's servants.\nThe nations' idols are silver and gold, crafted by human hands.\nThey have mouths but cannot speak, eyes but cannot see."
  },
  "ws-eec37411dcf33f9ea3": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 94:17–20",
    "text": "Had the Eternal not helped me, my nefesh (living self) would soon have dwelt in silence.\nWhen I said, “My foot is slipping,” your chesed (steadfast love), Eternal One, supported me.\nWhen worries multiplied within me, your consolations delighted my soul.\nCan a throne of destruction be allied with you, one that creates misery through law?"
  },
  "ws-eecd08f7e528071020": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:11–12",
    "text": "The mouth of the righteous is a spring of life; the mouth of the wicked conceals violence.\nHatred stirs up quarrels; love covers over every offense."
  },
  "ws-eee5e4377fd62fb246": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 24:27–28",
    "text": "Prepare your work outside and get it ready in the fields; afterward, build your house.\nDo not testify against your neighbor without cause or deceive with your lips."
  },
  "ws-ef8052c57fef969694": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:11–12",
    "text": "There is a generation that curses its father and does not bless its mother.\nA generation pure in its own eyes, though its filth has not been washed away."
  },
  "ws-efd1419c56db42daac": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 91:9–12",
    "text": "For you have made the Eternal, my refuge, the Most High, your dwelling place.\nNo harm will befall you; no plague will draw near your tent.\nGod will command the messengers to guard you on all your paths.\nThey will carry you in their palms, so your foot does not strike a stone."
  },
  "ws-effafdfb5d356e13a9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 73:9–12",
    "text": "They set their mouths against the heavens, while their tongues roam the earth.\nSo the people turn back to them and drink waters in abundance (the Hebrew is uncertain).\nThey say, “How can God know? Is there knowledge in the Most High?”\nLook, these are the wicked, always at ease, accumulating wealth."
  },
  "ws-f02295f6884546a5ce": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 68:9–12",
    "text": "The earth shook, and the heavens poured down rain before God, the One of Sinai, before God, the God of Israel.\nYou sent showers of generosity, God; when Your inheritance was exhausted, You restored it.\nYour community settled there; in Your goodness, God, You made provision for the poor.\nAdonai (Divine Sovereign) gives the word; a great host of women proclaim the news."
  },
  "ws-f06dc426c8c65039a2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 31:21–22",
    "text": "She has no fear for her household when snow comes, for they are all dressed in scarlet (possibly double layers).\nShe makes coverings for herself; fine linen and purple cloth are her clothing."
  },
  "ws-f08a10edc5003cddbf": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 118:29",
    "text": "Give thanks to YHWH, for God is good; God's chesed, steadfast love, endures forever."
  },
  "ws-f0df206cb73e97d7f5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 77:17–20",
    "text": "The waters saw You, God, the waters saw You and trembled; even the depths shook.\nThe clouds poured out water; the skies gave voice, and Your arrows flashed in all directions.\nThe sound of Your thunder was in the whirlwind; lightning lit up the world, and the earth trembled and shook.\nYour way was through the sea, Your path through mighty waters, and Your footsteps remained unknown."
  },
  "ws-f0eb17ae92babc0670": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 25:1–2",
    "text": "These too are proverbs of Solomon, copied by the people of Hezekiah, king of Judah.\nIt is the glory of God to conceal a matter, and the glory of rulers to investigate it."
  },
  "ws-f127aa0f68913be315": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:9–12",
    "text": "How can a young person keep their path pure? By guarding it according to your word.\nWith my whole heart I have sought you; do not let me stray from your mitzvot.\nI have hidden your promise in my heart, so I will not sin against you.\nBlessed are you, YHWH; teach me your statutes."
  },
  "ws-f132da500692ad7a7a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:11–12",
    "text": "If they say, “Come with us; let's lie in wait to shed blood and ambush innocent people for no reason.\nLet's swallow them alive like Sheol, whole like those who descend into the pit."
  },
  "ws-f1721ebe6b4c246ac5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:5–8",
    "text": "Hungry and thirsty, their nefesh, their very life, grew faint within them.\nThey cried out to YHWH in their distress, and God rescued them from their troubles.\nGod led them on a straight path toward a city where they could live.\nLet them thank YHWH for steadfast love and for wonders done for humanity."
  },
  "ws-f1c64006bead6a8f36": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 14:15–16",
    "text": "The inexperienced believe every word; the perceptive consider each step.\nThe wise are cautious and turn from harm; fools are reckless and confident."
  },
  "ws-f205a356d93b230a0e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 75:5–8",
    "text": "I said to the arrogant, “Do not boast,” and to the wicked, “Do not lift up your horn (symbol of strength).”\nDo not lift your horn (symbol of strength) on high; do not speak with a stiff neck.\nFor exaltation comes neither from the east nor west, nor from the wilderness.\nFor God is the judge: God brings one down and lifts another up."
  },
  "ws-f26cd3a25e8cab5401": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 89:29–32",
    "text": "I will maintain my chesed (steadfast love) for him forever, and my brit (covenant) with him will remain faithful.\nI will establish his descendants forever, his throne as enduring as the heavens.\nIf his descendants abandon my Torah (teaching) and do not walk according to my judgments,\nif they profane my statutes and do not keep my mitzvot (commandments),"
  },
  "ws-f277846e2556e02d7a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 115:13–16",
    "text": "God will bless all who live in awe of YHWH, the small and the great alike.\nMay YHWH increase your numbers, yours and your children's.\nMay you be blessed by YHWH, maker of heaven and earth.\nThe heavens belong to YHWH; the earth God has given to humanity."
  },
  "ws-f2d576808fc67b02a2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 7:9–10",
    "text": "at twilight, as evening fell, as night grew dark.\nA woman was coming to meet him, dressed as a sex worker and guarding her true intentions."
  },
  "ws-f383f76d1d5e9686f9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 20:7–8",
    "text": "One who lives with integrity is righteous; fortunate are the children who follow.\nA king who sits on the judgment seat winnows out all evil with his gaze."
  },
  "ws-f38bb2ffc7e921fe9b": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 15:27–28",
    "text": "Those who pursue dishonest gain trouble their own household; those who reject bribes will live.\nThe heart of the righteous considers how to respond; the mouths of evildoers pour out harm."
  },
  "ws-f424ce712630171dee": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 1:31–32",
    "text": "They will eat the fruit of their own ways and be filled with the consequences of their schemes.\nFor the waywardness of the inexperienced will kill them; the complacency of fools will destroy them."
  },
  "ws-f44e118c4a0f494d3e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 18:21–22",
    "text": "Life and death are in the power of the tongue; those who love its use will eat its fruit.\nOne who finds a wife finds something good and gains favor from Adonai."
  },
  "ws-f46b948d63dc02167e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:7–8",
    "text": "God stores up sound judgment for upright people and shields those who walk with integrity,\nguarding the paths of justice and protecting the way of those who live with devotion."
  },
  "ws-f48f2bea5d3bf653f5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 140:5–8",
    "text": "Guard me, YHWH, from the hands of the wicked; protect me from violent people who plan to trip me up.\nThe arrogant hide a trap for me; they spread out ropes and nets along the path, placing snares for me. Selah.\nI said to YHWH, “You are my God; listen, YHWH, to my pleas.”\nYHWH Adonai, strength of my salvation, you sheltered my head on the day of battle."
  },
  "ws-f4bb4a649ad147b6ef": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 3:35",
    "text": "The wise will inherit honor; fools carry away disgrace."
  },
  "ws-f4fb9090ab22c33dd9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 142:5–8",
    "text": "Look to my right and see: no one recognizes me. My refuge is gone; no one cares for my life.\nI cry to you, YHWH, saying, “You are my refuge, my portion in the land of the living.”\nListen to my cry, for I have been brought very low; save me from my pursuers, for they are stronger than I am.\nBring my nefesh out of confinement so I can thank your name; the righteous will gather around me, for you will deal generously with me."
  },
  "ws-f552bc7b363085f744": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 9:7–9",
    "text": "Go, eat your bread with joy and drink your wine with a glad heart, for God has already accepted your deeds.\nLet your clothes always be white, and let there be oil on your head.\nEnjoy life with the partner you love throughout the days of your fleeting life that God has given you under the sun, all your fleeting days. This is your share in life and in the work you do under the sun."
  },
  "ws-f55405dde7b66daf97": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 2:1–2",
    "text": "My child, if you receive my words and treasure my mitzvot (instructions) within you,\nturning your ear toward wisdom and inclining your heart toward understanding,"
  },
  "ws-f599e2f881d4e4378f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 16:33",
    "text": "The lot is cast into the lap; its every decision comes from Adonai."
  },
  "ws-f601d0e6da9dae9337": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 132:17–18",
    "text": "There I will make David’s horn of strength grow; I have prepared a lamp for my anointed.\nI will clothe his enemies in shame, while his crown flourishes upon him.”"
  },
  "ws-f6791ce77424244144": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 48:5–8",
    "text": "For look, the kings assembled and advanced together.\nThey saw, and were astonished; they were terrified and fled in haste.\nTrembling seized them there, anguish like that of a woman in labor.\nWith an east wind You shatter the ships of Tarshish."
  },
  "ws-f67daeda2835a4445a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:1–4",
    "text": "Give thanks to YHWH, for God is good; God's chesed, steadfast love, endures forever.\nLet those redeemed by YHWH say so, those God rescued from an oppressor's grip,\nGathered from many lands, from east and west, from north and sea.\nThey wandered in the wilderness, on a desolate road, and found no inhabited city."
  },
  "ws-f6dd92f613b704f273": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 30:33",
    "text": "Pressing milk produces butter, pressing a nose produces blood, and pressing anger produces strife."
  },
  "ws-f76fe58abea96d9a97": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 78:49–52",
    "text": "God sent against them fierce anger, rage, wrath and distress, a company of messengers of calamity.\nGod made a path for anger, did not spare their lives from death, and gave them over to pestilence.\nGod struck every firstborn in Egypt, the first fruits of their strength in the tents of Ham.\nGod led the people out like sheep and guided them like a flock through the wilderness."
  },
  "ws-f7daf312cdf2730798": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:21–22",
    "text": "Do not let them slip from your sight; keep them within your heart.\nFor they are life to those who find them, and healing to the whole body."
  },
  "ws-f7e65bd482e3dec0e2": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 13:15–16",
    "text": "Good judgment earns favor; the way of the treacherous is hard.\nPerceptive people act with knowledge; fools spread their foolishness."
  },
  "ws-f837b7202e3065ef77": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:29–30",
    "text": "A wicked person puts on a bold face; someone upright considers their path carefully.\nNo wisdom, understanding or counsel can stand against YHWH."
  },
  "ws-f850237c11195f3b25": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 2:1–3",
    "text": "I said to myself, “Come, let me test you with pleasure and let you experience what is good.” This, too, turned out to be hevel (vapor, fleeting breath).\nOf laughter I said, “It is madness,” and of pleasure, “What does it actually accomplish?”\nI explored in my heart how to draw my body toward wine, while my heart still guided me with wisdom, and how to embrace folly until I could see what is good for human beings to do under the heavens during their few days of life."
  },
  "ws-f868d33fb55c77e719": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 38:13–16",
    "text": "Those who seek my life set traps; those who seek my harm speak of ruin and devise deceit all day long.\nBut I do not hear, like someone who is deaf; I do not open my mouth, like someone who cannot speak.\nI have become like someone who does not hear and has no reply in their mouth.\nFor I wait for You, Eternal One; You will answer, Adonai, my God."
  },
  "ws-f87b3fb641ac59c3ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 138:5–8",
    "text": "They will sing of YHWH’s ways, for great is YHWH’s glory.\nThough YHWH is exalted, God sees the lowly and recognizes the proud from far away.\nIf I walk amid distress, you preserve my life; you stretch out your hand against the anger of my enemies, and your right hand saves me.\nYHWH will fulfill what concerns me. YHWH, your chesed endures forever; do not abandon the work of your hands."
  },
  "ws-f8bd52d53240beaff9": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 111:5–8",
    "text": "God gives food to those who live in awe and remembers the brit, the covenant, forever.\nGod revealed the power of divine deeds to the people, giving them the inheritance of nations.\nThe works of God's hands are truth and justice; all God's instructions are trustworthy.\nThey are established forever and ever, carried out in truth and integrity."
  },
  "ws-f8c691292de12da1d5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 49:13–16",
    "text": "Yet a person in honor does not remain; like animals, they perish.\nThis is their path, their folly, and those who come after them approve of their words. Selah.\nLike sheep they are appointed for Sheol (realm of the dead); death will shepherd them. The upright will rule over them in the morning; their form will wear away in Sheol, far from their dwelling.\nBut God will redeem my nefesh (living self) from the hand of Sheol (realm of the dead), for God will take me. Selah."
  },
  "ws-f9072894e3d304837f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 6:35",
    "text": "He will accept no compensation and will refuse even a great payment."
  },
  "ws-f937e3e415beefa664": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 136:13–16",
    "text": "Who divided Yam Suf, the Sea of Reeds, into parts; God's chesed endures forever.\nAnd led Israel through its midst; God's chesed endures forever.\nAnd swept Pharaoh and his army into Yam Suf; God's chesed endures forever.\nWho led God's people through the wilderness; God's chesed endures forever."
  },
  "ws-f98ad9119c24703838": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 44:5–8",
    "text": "You are my Sovereign, God; command deliverance for Jacob.\nThrough You we push back our adversaries; through Your name we trample those who rise against us.\nFor I do not trust in my bow, and my sword cannot save me.\nFor You have saved us from our adversaries, and You have put those who hate us to shame."
  },
  "ws-f9a48cc99ad2f19997": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 7:13–15",
    "text": "Look at the work of God: who can straighten what God has bent?\nIn a good day, enjoy the good; on a difficult day, consider this: God made the one alongside the other so that people cannot know anything of what will follow.\nI have seen everything in the days of my fleeting life: righteous people perish despite their righteousness, and wicked people prolong their lives despite their wickedness."
  },
  "ws-fa25ae52cde191cdab": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 17:1–2",
    "text": "Better a dry morsel with tranquility than a house full of feasts and quarrels.\nA wise servant will rule over a son who brings shame and share an inheritance among the brothers."
  },
  "ws-fa788047d8c42db3cd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 75:9–11",
    "text": "For there is a cup in the hand of the Eternal, filled with foaming, spiced wine. God pours from it; all the wicked of the earth will drain its dregs and drink.\nAs for me, I will declare this forever; I will sing to the God of Jacob.\nI will cut off every horn of the wicked; the horns of the righteous will be lifted up."
  },
  "ws-fa8ed0287101153732": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 12:13–14",
    "text": "Harmful speech sets a trap for wrongdoers; the righteous emerge from trouble.\nThe fruit of our speech brings us good; what our hands accomplish comes back to us."
  },
  "ws-fafd3aa77c8c7657b5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 95:9–11",
    "text": "when your ancestors tested me, putting me to the proof even though they had seen my work.\nFor forty years I was disgusted with that generation. I said, ‘They are a people whose hearts wander; they have not known my ways.’\nSo I swore in my anger: they would not enter my resting place.”"
  },
  "ws-fb28d0c30cc428c287": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 19:5–8",
    "text": "Yet their measure goes out through all the earth, their words to the world's farthest edge. God has set a tent for the sun among them.\nIt comes out like a bridegroom from his wedding canopy, rejoicing like an athlete about to run a course.\nIt rises from one end of the heavens and circles to the other; nothing is hidden from its heat.\nThe Torah (teaching) of the Eternal is whole, restoring the nefesh (soul); the testimony of the Eternal is trustworthy, making the inexperienced wise."
  },
  "ws-fb561a0f997465a0c4": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 107:9–12",
    "text": "For God satisfied the longing nefesh and filled the hungry nefesh with good things.\nSome sat in darkness and deepest shadow, imprisoned in misery and iron.\nFor they had rebelled against God's words and spurned the counsel of the Most High.\nGod humbled their hearts through toil; they stumbled with no one to help."
  },
  "ws-fbe50125c28e0e4b7e": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 10:13–14",
    "text": "Wisdom is found on the lips of a discerning person; a rod is for the back of someone who lacks understanding.\nWise people store up knowledge; a fool's mouth brings disaster close."
  },
  "ws-fbe920f4a1b1c1c6ec": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 45:1–4",
    "text": "For the music leader, to the tune of Lilies. A maskil (reflective song) of the children of Korach, a song of love.\nMy heart overflows with good words. I recite my composition for the king; my tongue is the pen of a skillful scribe.\nYou are the fairest among people; grace has been poured upon your lips. Therefore God has blessed you forever.\nStrap your sword to your thigh, mighty warrior, in your majesty and splendor."
  },
  "ws-fbf7c734f3b4df997f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 148:5–8",
    "text": "Let them praise the name of YHWH, for God commanded and they were created.\nGod established them forever, gave them a law that will not pass away.\nPraise YHWH from the earth, sea creatures and all depths,\nFire and hail, snow and mist, stormy winds carrying out God's word,"
  },
  "ws-fc60d076a39e8e155d": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 52:9–11",
    "text": "Look at the person who did not make God their refuge, who trusted in their great wealth and took strength in their destructive acts.\nBut I am like a flourishing olive tree in the house of God; I trust in God's chesed (steadfast love) forever and ever.\nI will thank You forever because of what You have done; I will hope in Your name, for it is good, in the presence of Your faithful ones."
  },
  "ws-fc61842398406b9ee8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Ecclesiastes 4:16–17",
    "text": "There was no end to all the people he led, yet those who came later did not rejoice in him. This, too, is hevel (vapor, fleeting breath), a pursuit of the wind.\nWatch your step when you go to the house of God. Draw near to listen rather than offering the sacrifices of fools, for they do not realize they are doing wrong."
  },
  "ws-fc8a6d3945a96113d8": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 144:9–12",
    "text": "God, I will sing a new song to you; I will make music for you on a ten-stringed harp.\nYou grant deliverance to kings and rescue your servant David from the deadly sword.\nFree me and rescue me from the hands of foreigners whose mouths utter falsehood and whose right hands swear falsely.\nMay our sons be like flourishing plants in their youth, our daughters like beautifully carved pillars for a palace."
  },
  "ws-fc91086f5613557f06": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 59:1–4",
    "text": "For the music leader, to the tune of Do Not Destroy. A mikhtam (inscribed song) of David, when Saul sent people to watch the house in order to kill him.\nRescue me from my enemies, my God; set me high above those who rise against me.\nRescue me from those who do harm; save me from people who shed blood.\nFor look, they lie in wait for my life; fierce people gather against me, though I have committed no transgression or sin, Eternal One."
  },
  "ws-fca3184189e66ffe11": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 9:9–10",
    "text": "Give wisdom to someone wise and they will grow wiser; teach someone just and they will gain more insight.\nThe beginning of wisdom is awe of Adonai, and knowledge of the Holy One is understanding."
  },
  "ws-fce3e39d92e34272fd": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 40:17–18",
    "text": "May all who seek You rejoice and be glad in You. May those who love Your deliverance always say, “Great is the Eternal!”\nI am poor and needy, yet Adonai (Divine Sovereign) is mindful of me. You are my help and my rescuer. My God, do not delay."
  },
  "ws-fe0560eec3588f6f9f": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 25:5–8",
    "text": "Guide me in your truth and teach me, for you are the God who saves me. I wait for you all day.\nRemember your compassion and your chesed (steadfast love), Eternal One; they have been with us from ancient times.\nDo not hold the wrongs of my youth or my transgressions against me. Remember me with your steadfast love, for the sake of your goodness, Eternal One.\nThe Eternal is good and upright, and therefore teaches those who have gone astray the way to walk."
  },
  "ws-fe1cb4660ea7802d29": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 37:25–28",
    "text": "I was young and now I am old, but I have not seen the righteous abandoned or their children begging for bread.\nThey are always giving generously and lending, and their descendants are a blessing.\nTurn away from evil and do good, and dwell securely forever.\nFor the Eternal loves justice and does not abandon the faithful. They are protected forever, but the descendants of the wicked are cut off."
  },
  "ws-fe5e39ee65ed665b64": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 97:5–8",
    "text": "Mountains melt like wax before the Eternal, before the Sovereign of all the earth.\nThe heavens proclaim God's justice, and all the peoples see God's glory.\nLet all who serve carved images, who boast in idols, be ashamed. Bow before God, all you gods.\nZion hears and rejoices; the daughters of Judah are glad because of your judgments, Eternal One."
  },
  "ws-fe9587bb6d2c5f668a": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 45:17–18",
    "text": "Your children will take the place of your ancestors; you will appoint them as rulers throughout the land.\nI will make your name remembered for every generation, and peoples will thank you forever and ever."
  },
  "ws-fefe838b26895028ea": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 4:9–10",
    "text": "She will place a graceful wreath on your head and bestow on you a crown of splendor.”\nListen, my child, and receive my words, and the years of your life will increase."
  },
  "ws-ff0807411202da359c": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 28:11–12",
    "text": "A wealthy person may think themselves wise, but a discerning poor person sees through them.\nWhen the righteous rejoice, there is great splendor; when the wicked rise, people go into hiding."
  },
  "ws-ff21542c256d7e9802": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 5:11–12",
    "text": "At your end you will groan when your flesh and body are consumed.\nYou will say, “How I hated correction and how my heart despised rebuke!"
  },
  "ws-ff5a375967fde758b5": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 11:25–26",
    "text": "A generous nefesh (person) will flourish; whoever refreshes others will themselves be refreshed.\nPeople curse those who hoard grain; blessing rests on the head of those who sell it."
  },
  "ws-ff747ec583bd407312": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 119:33–36",
    "text": "Teach me, YHWH, the way of your statutes; I will safeguard it to the end.\nGive me understanding, so I can safeguard your Torah and keep it wholeheartedly.\nGuide me on the path of your mitzvot, for I delight in it.\nIncline my heart toward your testimonies and away from unjust gain."
  },
  "ws-ff915fa2a4b6d2e0ca": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Psalms 1:5–6",
    "text": "So the wicked cannot stand in judgment, nor those who do wrong in the assembly of the righteous.\nFor the Eternal One knows the path of the righteous; the path of the wicked leads to ruin."
  },
  "ws-ffcbbc7f125e0d1e99": {
    "credit": "WisdomStream contemporary rendering from the Hebrew",
    "source": "Proverbs 21:13–14",
    "text": "Whoever shuts their ears to the cry of the poor will one day cry out and receive no answer.\nA gift given in secret quiets anger; a concealed bribe can calm fierce rage."
  }
};
  if (!Array.isArray(window.STILL_CARDS)) return;
  for (const card of window.STILL_CARDS) {
    if (!Object.prototype.hasOwnProperty.call(revisions, card.id)) continue;
    const next = revisions[card.id];
    if (card.source === next.source && card.credit === "JPS 1917 English translation") {
      card.text = next.text;
      card.credit = next.credit;
    }
  }
})();
