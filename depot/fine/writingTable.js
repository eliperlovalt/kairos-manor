/* writingTable: a lady's mahogany bonheur-du-jour on fine cells: four cabriole legs, a moulded top with a leather writing inset tooled with a gilt line, a frieze drawer with a brass knob, and at the back a low superstructure of pigeonholes between two tiny drawers under a brass gallery; on the surface a sheet of writing paper and an inkstand with a quill */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('writingTable',F.info('writingTable'),o=>{const k=kit(),W=o.wood||o.c||'#5a2418',WL=lite(W,.22),WD=dark(W,.4),B='#b8913a',PA='#f1ede0',LE='#8a5a34',GL=C.gilt||'#c9a227';
  /* the top: a slab with a lighter moulded edge, a bead beneath */
  k.box(-15,14,-7,16,14,8,W);
  F.moulding(k,-15,16,-7,8,14,[[0,1,WL]]);
  k.box(-13,13,-5,14,13,6,WL);
  /* the leather inset with a gilt line, and the frieze below with its drawer and brass knob */
  k.box(-11,14,-2,12,14,7,GL);k.box(-10,14,-1,11,14,6,LE);
  k.box(-13,10,-5,14,12,6,W);
  F.panel(k,'z',7,-6,7,10,12,W,WL);k.put(0,11,8,B);k.put(1,11,8,B);
  /* four cabriole legs on pad feet, knees out */
  for(const[x,dx]of[[-14,-1],[13,1]])for(const[z,dz]of[[-6,-1],[6,1]])F.cabrioleLean(k,x,z,10,dx,dz,W,2);
  /* the superstructure: carcass, pigeonholes in the middle, a tiny drawer each side, a moulded top, a brass gallery */
  k.box(-14,15,-7,15,21,-3,W);
  for(let x=-7;x<=7;x+=4)for(const[a,b]of[[x,x+2]]){k.box(a,16,-5,b,19,-3,'#000000');}
  for(let x=-7;x<=7;x+=4)k.box(x,16,-6,x+2,19,-5,WD);
  for(const x of[-5,3]){k.box(x,16,-4,x+1,16,-4,PA);k.box(x,17,-4,x,18,-4,PA)}
  F.moulding(k,-14,15,-7,-3,21,[[0,0,WL]]);
  k.box(-8,20,-3,8,20,-3,WL);
  for(const[a,b]of[[-14,-10],[11,15]]){F.panel(k,'z',-3,a+0,b,16,19,W,WL);k.put((a+b)>>1,17,-2,B)}
  for(let x=-14;x<=15;x++){k.put(x,23,-7,B);if((x+14)%3===0)k.put(x,22,-7,B)}
  for(const x of[-14,15])for(let z=-6;z<=-3;z++){k.put(x,23,z,B);if(z%2===0)k.put(x,22,z,B)}
  /* on the surface: a sheet of writing paper, an inkstand with a quill */
  k.box(-6,15,1,2,15,6,PA);
  k.box(8,15,-1,13,15,2,'#1b1b1b');k.box(9,16,0,10,17,1,'#2a2a2a');k.box(12,16,0,12,17,1,B);
  for(let i=0;i<5;i++)k.put(10+i%2,18+i,0,PA);
  return{V:k.V,unit:F.U,size:[1.955,1.38,1.035]}});
})(PROPS);
