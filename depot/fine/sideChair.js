/* sideChair: the Hepplewhite/Sheraton mahogany single chair, carved fine: square back with a bead-topped rail and a pierced vase splat between slender bars, a drop-in crimson seat, square front legs, splayed back legs, low H-stretchers; old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('sideChair',F.info('sideChair'),o=>{const k=kit(),W=C.mah,L=F.lite(W,.22),D=F.dark(W,.2),R=o.c||'#7a1f2a',RP=F.lite(R,.25);
  /* front legs: square, straight, a spade foot */
  for(const x of[-6,6]){k.box(x,0,6,x+1,10,7,W);k.box(x,0,6,x+1,0,7,D)}
  /* back legs: foot splayed to the rear, rising as stiles to the top rail */
  for(const x of[-6,6]){k.box(x,0,-6,x+1,3,-5,W);k.box(x,4,-5,x+1,27,-4,W)}
  /* seat rails */
  k.box(-4,8,7,5,10,7,W);k.box(-4,8,-5,5,10,-4,W);
  for(const x of[-6,7])k.box(x,8,-4,x,10,5,W);
  /* drop-in seat in the old crimson, piped */
  F.cushion(k,-5,10,-4,6,11,6,R,RP,'seat');
  /* low H-stretcher */
  for(const x of[-6,7])k.box(x,3,-3,x,3,5,D);
  k.box(-5,3,1,6,3,1,D);
  /* the back: lower rail, three-bar and vase splat, top rail with a bead */
  k.box(-4,14,-5,5,15,-4,W);
  k.box(-6,25,-5,7,27,-4,W);
  k.box(-4,26,-3,5,26,-3,L);
  for(const x of[-3,4])k.box(x,16,-5,x,24,-5,W);
  k.box(0,16,-5,1,17,-5,W);k.box(-1,18,-5,2,21,-5,W);k.box(0,22,-5,1,24,-5,W);
  k.box(-1,19,-4,2,20,-4,L);
  /* a plainer middle carving: four legs, seat, back with one splat */
  const m=kit();
  for(const x of[-6,6]){m.box(x,0,6,x+1,10,7,W);m.box(x,0,-6,x+1,3,-5,W);m.box(x,4,-5,x+1,27,-4,W)}
  m.box(-5,8,-5,6,11,6,R,'seat');m.box(-6,25,-5,7,27,-4,W);m.box(0,15,-5,1,24,-4,W);
  return{V:k.V,mid:F.clipTo(m.V,k.V),unit:F.U,size:[0.805,1.61,0.805]}});
})(PROPS);
