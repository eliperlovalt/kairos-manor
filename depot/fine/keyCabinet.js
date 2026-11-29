/* keyCabinet: a Victorian oak key cupboard on fine cells: a moulded cornice, a shaped bottom apron, the door stood open to show a dark back with three rows of brass hooks, iron keys on them, one ivory label strip above each row, a brass lock and hinges */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('keyCabinet',F.info('keyCabinet'),o=>{const k=kit(),W=C.oak,WD='#3a2a22',BR=C.brass,IR=C.iron,IV='#e8dcc0';
  /* carcass: dark back, two oak sides, the floor of the box */
  k.box(-11,28,0,12,46,1,WD);
  k.box(-11,28,2,-10,46,6,W);k.box(11,28,2,12,46,6,W);
  k.box(-10,28,2,11,29,6,W);
  /* shaped bottom: a plank with a scalloped arch cut from its lower edge */
  k.box(-12,24,0,13,27,7,W);
  k.del(-6,24,1,7,25,7);k.del(-4,26,1,5,26,7);
  /* cornice: a top board and a stepped moulding */
  k.box(-11,46,0,12,47,6,W);
  k.box(-12,48,0,13,49,7,W);k.box(-12,49,0,13,49,7,lite(W,.15));
  /* door stood open: its two stiles stay on the front, a hinge on the left, a lock on the right */
  k.box(-10,29,6,-9,45,7,W);k.box(10,29,6,11,45,7,W);
  for(const y of[32,42])k.box(-11,y,7,-10,y+1,7,BR);
  k.box(10,36,7,11,37,7,BR);k.put(10,35,7,IR);
  /* three rows: a label strip, then brass hooks with iron keys hanging */
  for(const hy of[43,37,31]){
    k.box(-8,hy+2,2,9,hy+2,2,IV);
    for(let i=0;i<6;i++){const x=-8+4*i;
      k.put(x,hy,3,BR);
      if((i+hy)%3===0)continue;
      const c=(i+hy)%2?IR:'#7a6a50';
      k.put(x,hy-1,3,c);k.put(x,hy-2,3,c);k.put(x,hy-3,3,c);
      k.put(x+1,hy-3,3,c)}}
  /* middle: a plainer box with the rows as bands */
  const m=kit();
  m.box(-11,28,0,12,46,1,WD);m.box(-11,28,2,-10,46,6,W);m.box(11,28,2,12,46,6,W);
  m.box(-12,24,0,13,27,7,W);m.del(-6,24,1,7,25,7);
  m.box(-12,48,0,13,49,7,W);m.box(-11,46,0,12,47,6,W);
  m.box(-10,28,2,11,29,6,W);
  for(const hy of[43,37,31]){m.box(-8,hy+2,2,9,hy+2,2,IV);m.box(-9,hy-2,3,10,hy,3,IR)}
  return{V:k.V,mid:F.clipTo(m.V,k.V),unit:F.U,size:[1.495,2.875,0.805]}});
})(PROPS);
