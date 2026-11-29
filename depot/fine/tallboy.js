/* tallboy: a Georgian mahogany chest-on-chest on fine cells: bracket feet, a lower chest of three long drawers, a moulded waist, a narrower upper chest set back (two short drawers over three long) with canted fluted corners, brass bail handles and escutcheons, a projecting cornice */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('tallboy',F.info('tallboy'),o=>{const k=kit(),M=o.wood||C.mah,MD='#4a3020',ML='#8a5a32',BR='#b8913a';
  /* a drawer: a cock-beaded front (lighter edge round a mahogany field) with brass bail handles and an escutcheon */
  const drawer=(x0,x1,y0,y1,z,hs)=>{F.panel(k,'z',z,x0,x1,y0,y1,M,ML);
    const ym=Math.round((y0+y1)/2);
    for(const h of hs){k.box(h-1,ym,z+1,h+1,ym,z+1,BR);k.put(h-1,ym-1,z+1,F.dark(BR,.3));k.put(h+1,ym-1,z+1,F.dark(BR,.3))}
    k.put(Math.round((x0+x1)/2),ym-1,z,BR)};
  /* bracket feet: four feet with a shaped apron between the front pair */
  for(const x of[-11,10])for(const z of[1,10]){k.box(x,0,z,x+2,2,z+2,M)}
  k.box(-8,2,11,9,2,12,M);k.box(-8,1,12,-7,1,12,M);k.box(8,1,12,9,1,12,M);
  k.box(-8,2,1,9,2,2,M);
  /* plinth moulding */
  k.box(-12,3,0,13,3,13,MD);
  /* lower chest: three long drawers, canted front corners */
  k.box(-11,4,1,12,20,12,M);
  k.del(-11,4,12,-11,20,12);k.del(12,4,12,12,20,12);
  k.box(-11,4,11,-11,20,11,ML);k.box(12,4,11,12,20,11,ML);
  k.box(-11,19,1,12,20,12,MD);   /* top rail in shadow */
  k.box(-10,19,12,11,19,12,ML);
  for(const[y0,y1]of[[5,8],[10,13],[15,18]])drawer(-10,11,y0,y1,12,[-5,6]);
  /* the moulded waist: a bead, a thumb moulding, a cove */
  k.box(-12,21,0,13,21,13,M);k.box(-12,22,0,13,22,13,ML);k.box(-11,23,1,12,23,12,MD);
  /* upper chest, narrower and set back, with canted fluted corners */
  k.box(-9,24,3,10,43,10,M);
  k.del(-9,24,10,-9,43,10);k.del(10,24,10,10,43,10);
  k.box(-9,24,9,-9,43,9,ML);k.box(10,24,9,10,43,9,ML);
  k.box(-9,24,3,10,24,9,MD);k.box(-8,24,10,9,24,10,ML);
  for(const[y0,y1]of[[25,28],[30,33],[35,38]])drawer(-8,9,y0,y1,10,[0]);
  drawer(-8,0,40,42,10,[-4]);drawer(2,9,40,42,10,[5]);
  k.box(1,40,10,1,43,10,MD);
  /* cornice: frieze, cove, bead and a projecting cap, with dentils along the front */
  k.box(-10,44,2,11,44,11,MD);
  for(let x=-10;x<=11;x+=2)k.put(x,44,11,ML);
  k.box(-10,45,2,11,45,11,M);
  k.box(-11,46,1,12,46,12,M);
  k.box(-11,47,1,12,47,12,ML);
  return{V:k.V,unit:F.U,size:[1.495,2.76,1.495]}});
})(PROPS);
