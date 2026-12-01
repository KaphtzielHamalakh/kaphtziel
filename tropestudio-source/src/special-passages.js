// Reconstructed from TropeTrainer 3.2 code 0x4efe13–0x4f044a and
// 0x4f0895–0x4f08ec. See reference/SPECIAL-PASSAGES.md for evidence.
export function specialPassageContext(word,afterEtnachta=false){
 const {chapter:c,verse:v,group,ref}=word,book=ref.replace(/\d.*$/,'');
 const sof=group==='SILLUQ',zakef=group==='ZAKEF_KATON',late=zakef&&afterEtnachta,etna=group==='ETNACHTA';
 let mask=0,journey;
 if(book==='EXO'){
  if(c===14&&[29,31].includes(v)&&sof)mask|=1|(v===29?256:128);
  else if(c===14&&v===31&&late)mask|=512;
  else if(c===15&&[1,16,21].includes(v)){
   if(late)mask|=64;else if(etna)mask|=32;else if(sof)mask|=129;
  }else if(c===15&&[2,3,6,11,18].includes(v)){
   if(zakef)mask|=v===2&&late?512:late?64:16;
   else if(etna)mask|=32;
   else if(sof)mask|=1|(v===3?256:128);
  }
  if((c===14&&[29,31].includes(v)||c===15&&(v>=1&&v<=19||v===21))&&(sof||late))mask|=1;
  if(c===14&&[29,31].includes(v)&&sof)mask|=2;
  if(c===15&&[1,2,6,11,13,16,17,18,19,21].includes(v)&&(sof||late))mask|=4;
  if(c===15&&[2,16].includes(v)&&(sof||late))mask|=8;
 }
 if(book==='NUM'){
  if(c===10&&[15,19,23,27].includes(v))journey='1';
  else if(c===10&&[16,20,24,27].includes(v))journey='2';
  else if(c===33&&[11,17,19,21,23,25,27,29,31,33,35,41,43,45].includes(v))journey='1';
  else if(c===33&&[12,18,20,22,24,26,28,30,32,34,36,42,44,46].includes(v))journey='2';
 }
 const flags={1:'TRUE',2:'ChabadSongOfMosesEndOfBook',4:'ChabadSongOfMosesSofPasuk',8:'ChabadSongOfMosesZakefKaton',16:'BinderSongOfMosesEarlyZakefKaton',32:'BinderSongOfMosesEtnachta',64:'BinderSongOfMosesLateZakefKaton',128:'BinderSongOfMosesSofPasuk',256:'BinderSongOfMosesShortSofPasuk',512:'BinderSongOfMosesLateZakefKaton2'};
 return {song_of_moses:Object.entries(flags).filter(([bit])=>mask&+bit).map(([,name])=>name),in_journey:journey,
  in_creation_day:!!word.creationReading&&book==='GEN'&&c===1&&[5,8,13,19,23,31].includes(v)&&sof};
}
