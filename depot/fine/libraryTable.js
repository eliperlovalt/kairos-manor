/* libraryTable: a Regency library table: a square walnut top with a moulded edge and a green leather inset tooled with a gold line, a frieze of drawers with brass knobs on all four sides, a heavy turned pedestal on a plinth with brass castors; on top an open book, red-bound books, an inkstand and a brass reading lamp with a green glass shade */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('libraryTable',F.info('libraryTable'),o=>{const k=kit(),W='#4a3020',WR='#5b2a1a',WL=lite(W,.2),G='#2f5a3a',BR='#b8913a',RD='#7a1f2a',cx=.5,cz=.5;
  /* the top: moulded walnut edge, a bead beneath, leather inset with a gold tooled line */
  k.box(-16,17,-16,17,18,17,W);
  F.moulding(k,-16,17,-16,17,18,[[0,0,WL]]);
  k.box(-15,16,-15,16,16,16,dark(W,.25));
  k.box(-14,18,-14,15,18,15,G);F.moulding(k,-12,13,-12,13,18,[[0,0,'#c9a227']]);
  /* the frieze: drawers on four faces, brass knobs */
  k.box(-13,11,-13,14,15,14,WR);F.moulding(k,-13,14,-13,14,15,[[0,0,WL]]);F.moulding(k,-13,14,-13,14,11,[[0,0,WL]]);
  for(const[a,b]of[[-12,-2],[3,13]]){
    F.drawer(k,'z',15,a,b,12,14,WR,WL,BR);F.drawer(k,'z',-14,a,b,12,14,WR,WL,BR);
    F.drawer(k,'x',15,a,b,12,14,WR,WL,BR);F.drawer(k,'x',-14,a,b,12,14,WR,WL,BR)}
  /* the pedestal and plinth on castors */
  F.turn(k,cx,cz,[[10,10,6,WL],[9,9,3.6],[7,8,3],[6,6,5,WL],[5,5,5.4],[4,4,5,WL]],W);
  k.box(-9,2,-9,10,3,10,W);F.moulding(k,-9,10,-9,10,3,[[0,0,WL]]);
  for(const x of[-9,9])for(const z of[-9,9])k.box(x,0,z,x+1,1,z+1,BR);
  /* on top: an open book, red-bound books, an inkstand, the lamp */
  k.box(-11,19,-5,-3,19,3,'#efe6cf','face');k.box(-7,19,-5,-7,19,3,'#b9ae8f','face');k.box(-12,19,-6,-2,19,-6,RD);k.box(-12,19,4,-2,19,4,RD);
  k.box(5,19,-10,12,20,-4,RD);k.box(6,21,-10,12,22,-4,dark(RD,.3));k.box(5,19,-10,5,20,-4,'#efe6cf');
  k.box(-12,19,8,-6,20,12,BR);k.box(-10,21,9,-8,22,11,'#1a1a1a');
  k.box(4,19,4,7,20,7,BR);k.box(5,21,5,6,26,6,BR);k.box(5,27,5,6,28,6,C.flame,'flame');
  for(let y=29;y<=33;y++){const r=[4,3,2,1,0][y-29];k.box(5-r,y,5-r,6+r,y,6+r,'#3f8a52')}
  const m=kit();m.box(-16,17,-16,17,18,17,W);m.box(-14,18,-14,15,18,15,G);m.box(-13,11,-13,14,15,14,WR);m.box(-5,2,-5,6,10,6,W);m.box(-9,0,-9,10,3,10,W);
  m.box(-11,19,-5,-3,19,3,'#efe6cf','face');m.box(5,19,-10,12,22,-4,RD);m.box(-12,19,8,-6,20,12,BR);m.box(4,19,4,7,26,7,BR);m.box(5,27,5,6,28,6,C.flame,'flame');m.box(2,29,2,9,31,9,'#3f8a52');m.box(4,32,4,7,33,7,'#3f8a52');
  return{V:k.V,mid:F.clipTo(m.V,k.V),unit:F.U,size:[1.9,2,1.9]}});
})(PROPS);
