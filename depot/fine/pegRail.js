/* pegRail: a painted deal peg rail: moulded board with a capped shelf above and a scalloped apron below, five turned Shaker pegs, a linen apron, a black bonnet, a dark cape and a cloth cap hung on them */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('pegRail',F.info('pegRail'),o=>{const k=kit(),O='#8a5a32',D='#6b4226',S='#3a3a44',L='#f1ede0',B='#22242a',OL=F.lite(O,.18);
  /* board and the scalloped apron: pendant points every 6 cells */
  k.box(-18,7,0,19,13,1,O);k.box(-18,5,0,19,6,1,O);
  for(let x=-18;x<=19;x++)if((x+18)%6>=1&&(x+18)%6<=4)k.put(x,4,1,D);
  /* the cap shelf: cove, top, edge bead, back fillet */
  k.box(-18,14,0,19,14,2,D);k.box(-18,15,0,19,16,3,O);k.box(-18,17,0,19,17,1,OL);
  /* five turned pegs: shaft and knob */
  const px=[-14,-7,0,7,14];
  for(const x of px){k.box(x,10,2,x,11,3,D);k.box(x,10,4,x,11,5,D)}
  /* linen apron on peg one: bib and a folded skirt */
  k.box(-15,9,3,-13,11,3,L);
  for(let x=-17;x<=-11;x++)k.box(x,2,3,x,8,3,Math.floor((x+17)/2)%2?F.dark(L,.12):L);
  /* black bonnet on peg two */
  F.ball(k,-7,7,3,2.4,B);k.box(-10,5,3,-5,6,3,B);k.box(-9,7,4,-5,7,4,S);
  /* dark cape on peg four: collar and two folds */
  k.box(4,10,3,10,11,3,S);
  for(let x=3;x<=11;x++)k.box(x,0,3,x,9,3,Math.floor((x-3)/3)%2?F.dark(S,.25):S);
  /* cloth cap on peg five */
  k.box(12,7,3,16,9,3,B);k.box(12,7,4,17,7,4,S);
  return{V:k.V,unit:F.U,size:[2.185,1.035,.575],anchor:'wall'}});
})(PROPS);
