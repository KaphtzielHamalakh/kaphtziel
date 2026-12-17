export const TUNINGS={
 guitar:[
  {id:'standard',name:'Standard',notes:[40,45,50,55,59,64]},
  {id:'drop-d',name:'Drop D',notes:[38,45,50,55,59,64]},
  {id:'half-down',name:'Half step down',notes:[39,44,49,54,58,63]}
 ],
 ukulele:[
  {id:'high-g',name:'Standard · High G',notes:[67,60,64,69]},
  {id:'low-g',name:'Low G',notes:[55,60,64,69]},
  {id:'baritone',name:'Baritone',notes:[50,55,59,64]}
 ]
};
const noteNames=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
export const noteName=n=>noteNames[n%12];
export const octave=n=>Math.floor(n/12)-1;
export const frequency=n=>440*2**((n-69)/12);
export const cents=(hz,n)=>1200*Math.log2(hz/frequency(n));
export function closest(hz,notes){
 return notes.reduce((best,n,i)=>Math.abs(cents(hz,n))<Math.abs(cents(hz,notes[best]))?i:best,0);
}
export function pitch(input,sampleRate){
 // Decimate by averaging groups. The bounded YIN search tracks fundamentals, not the strongest overtone.
 const step=Math.max(1,Math.round(sampleRate/12000));
 const rate=sampleRate/step,n=Math.floor(input.length/step),samples=new Float32Array(n);
 if(n<256)return null;
 let mean=0,rms=0;
 for(let i=0;i<n;i++){
  let v=0;for(let j=0;j<step;j++)v+=input[i*step+j];v/=step;
  samples[i]=v;mean+=v;rms+=v*v;
 }
 mean/=n;
 if(Math.sqrt(Math.max(0,rms/n-mean*mean))<.003)return null;
 const min=Math.max(2,Math.floor(rate/530)),max=Math.min(Math.ceil(rate/58),Math.floor(n/2)-2),window=n-max-1;
 const d=new Float64Array(max+2);d[0]=1;
 let sum=0;
 for(let lag=1;lag<=max+1;lag++){
  let sq=0;for(let i=0;i<window;i++){const delta=samples[i]-samples[i+lag];sq+=delta*delta;}
  sum+=sq; d[lag]=sum>1e-16?sq*lag/sum:1;
 }
 let i=min;while(i<=max&&d[i]>.15)i++;
 if(i>max)return null;
 while(i<max&&d[i+1]<d[i])i++;
 const l=d[i-1],m=d[i],r=d[i+1],curvature=l-2*m+r;
 const refined=i+(curvature>1e-8?Math.min(.5,Math.max(-.5,(l-r)/(2*curvature))):0);
 return {hz:rate/refined,confidence:1-m};
}

