/* nightTable: a Georgian mahogany pot cupboard on fine cells: a three-sided galleried top with a hand-hole in each side, a drawer with a brass knob, a fielded-panel door, four short square tapering legs */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('nightTable',F.info('nightTable'),o=>{const k=kit(),W=o.wood||C.mah,WD='#4a3020',WL='#8a5a32',BR='#b8913a';
  /* four square legs, tapering to a small foot (1 cell at the floor, 2 above) */
  for(const[x,z,a,b]of[[-5,1,0,0],[6,1,1,0],[-5,12,0,1],[6,12,1,1]]){
    k.box(x,0,z,x,1,z,W);k.box(x-a,2,z-b,x-a+1,4,z-b+1,W)}
  /* carcass: a plain dark back and sides, an apron rail under the door */
  k.box(-4,5,1,5,12,12,WD);k.box(-5,5,1,-5,12,12,W);k.box(6,5,1,6,12,12,W);
  k.box(-4,4,1,5,4,12,W);
  /* the door: a mahogany frame with a fielded panel, a brass knob */
  k.box(-5,5,13,6,11,13,W);
  F.panel(k,'z',13,-3,4,6,10,dark(W,.25),lite(W,.12));
  k.put(4,8,14,BR);k.put(4,9,14,BR);   /* knob on the lock stile */
  /* the drawer: cock-beaded edge in the lighter tone, one brass knob */
  k.box(-5,12,13,6,13,13,W);
  F.panel(k,'z',13,-4,5,12,13,W,WL);
  k.put(0,12,14,BR);k.put(1,12,14,BR);k.put(0,13,14,BR);k.put(1,13,14,BR);
  /* the top slab and a bead under it */
  k.box(-6,14,0,7,14,13,W);
  F.moulding(k,-5,6,1,12,13,[[0,0,lite(W,.1)]]);
  /* the gallery: back and both sides rise, the front is open; a hand-hole through each side */
  k.box(-6,15,0,7,17,0,W);
  k.box(-6,15,1,-6,17,13,W);k.box(7,15,1,7,17,13,W);
  k.del(-6,16,5,-6,17,8);k.del(7,16,5,7,17,8);
  k.box(-6,17,0,7,17,0,WL);k.box(-6,17,1,-6,17,4,WL);k.box(7,17,1,7,17,4,WL);k.box(-6,17,9,-6,17,13,WL);k.box(7,17,9,7,17,13,WL);
  /* brass hinges, a keyhole, a darker plinth rail, a brass candlestick */
  k.put(-5,10,14,BR);k.put(-5,6,14,BR);k.put(4,7,14,'#1a120c');
  F.moulding(k,-5,6,1,12,4,[[0,0,dark(W,.15)]]);
  F.turn(k,4.5,3.5,[[15,15,1.5,BR],[16,17,.6,BR]],BR);
  /* a small book on the top */
  k.box(-3,15,5,2,15,10,'#3a4a2a');k.box(-3,15,10,2,15,10,'#e8dcc0');
  /* a plainer middle: legs, a solid carcass, the top and the gallery, the drawer and door as two shades */
  const m=kit();
  for(const[x,z]of[[-5,1],[6,1],[-5,12],[6,12]])m.box(x,0,z,x,4,z,W);
  m.box(-5,5,1,6,12,13,W);m.box(-4,6,13,5,10,13,dark(W,.25));m.box(-3,12,13,4,13,13,WL);
  m.box(-6,14,0,7,14,13,W);m.box(-6,15,0,7,17,0,W);m.box(-6,15,0,-6,17,13,W);m.box(7,15,0,7,17,13,W);
  m.del(-6,16,5,-6,17,8);m.del(7,16,5,7,17,8);
  return{V:k.V,mid:F.clipTo(m.V,k.V),unit:F.U,size:[0.805,1.035,1.495]}});
})(PROPS);
