/* cueRack: a Victorian mahogany wall cue rack: arched cornice and shaped base, six tapering cues held by a slotted upper rail and a lower cup rail, a ball rack and chalk at the side */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('cueRack',F.info('cueRack'),o=>{const k=kit(),M='#74331f',D='#5a2418',ML=F.lite(M,.18),ASH='#d8c49a',DK='#3a2418',IV='#efe6cf',SL=F.dark(M,.45);
  /* back board and frame stiles */
  k.box(-14,34,0,15,66,0,D);k.box(-14,34,1,15,66,1,M);
  k.box(-14,34,2,-13,66,2,M);k.box(14,34,2,15,66,2,M);
  /* shaped base: plinth with pendant points */
  k.box(-14,32,0,15,33,2,M);k.box(-14,34,2,15,34,2,ML);
  for(let x=-13;x<=14;x++)if((x+13)%6<3)k.put(x,32,3,D);
  /* moulded cornice and an arched pediment */
  k.box(-14,67,0,15,67,3,M);k.box(-14,68,0,15,68,2,ML);
  k.box(-14,69,0,-12,69,2,M);k.box(13,69,0,15,69,2,M);
  k.box(-8,69,0,9,69,2,ML);
  /* six cues: dark butt (2 wide), ash shaft, white tip */
  const cx=[-11,-7,-3,1,5,9];
  for(const x of cx){k.box(x,35,2,x+1,47,2,DK);k.box(x,48,2,x,64,2,ASH);k.put(x,65,2,IV)}
  /* upper slotted rail and lower cup rail */
  k.box(-14,58,3,15,60,3,M);k.box(-14,60,3,15,60,3,ML);for(const x of cx)k.box(x,58,3,x,59,3,SL);
  k.box(-14,36,3,15,39,3,M);k.box(-14,39,3,15,39,3,ML);for(const x of cx)k.box(x,37,3,x+1,38,3,SL);
  /* ball rack at the side: a shelf and three balls; chalk cube above */
  k.box(12,44,3,15,44,3,ML);k.put(12,45,3,'#b8202a');k.put(13,45,3,IV);k.put(14,45,3,'#c8a820');k.put(15,45,3,'#2a6a3a');
  return{V:k.V,unit:F.U,size:[1.725,4.025,.345]}});
})(PROPS);
