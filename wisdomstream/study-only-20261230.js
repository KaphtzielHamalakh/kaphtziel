/* Contextual editorial holds, 2026-12-30. Source cards remain searchable. */
(()=>{
const holds={
  "ws-c06c03d29b2f1e7e59": "Verse 164 is a doctrinal rebuke using an unfamiliar botanical comparison; retain it in context for Dhammapada study rather than offering it as a stand-alone reflection.",
  "ws-2d5d3e41ee7af525cd": "Verse 419 describes the awakened Brahmana using rebirth terminology and a technical epithet; an isolated card needs chapter context.",
  "ws-4420133da0e2fe6415": "Verse 423 is a technical description of liberation and former lives. Retain it for source study, with the concluding Brahmana chapter, rather than automatic inspiration.",
  "ws-3e43828a33168231a8": "Verse 353 presents the Buddha’s self-description as dialogue; without the surrounding narrative it reads as a personal boast and is unsuitable as a daily prompt."
};
if(!Array.isArray(window.STILL_CARDS))return;
for(let i=0;i<window.STILL_CARDS.length;i++){const c=window.STILL_CARDS[i];if(Object.prototype.hasOwnProperty.call(holds,c.id))window.STILL_CARDS[i]={...c,coherenceStatus:'archival-context-hold',coherenceNote:holds[c.id],discoveryEligible:false,reflectionEligible:false};}
})();
