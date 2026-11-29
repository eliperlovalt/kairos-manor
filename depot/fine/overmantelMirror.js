/* overmantelMirror: a George II/III carved giltwood overmantel: pale plate with a reflection band, raised outer moulding and inner bead, eared top corners, swan-neck pediment round a central shell cartouche, a scalloped apron; fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('overmantelMirror',F.info('overmantelMirror'),o=>{const k=kit(),G=C.gilt,D=C.gold,S=F.dark(C.gilt,.3),L=F.lite(C.gold,.22),GL='#bfd8e8',GB='#dcecf5';
  /* symmetric about the cell axis x=.5: b mirrors a box */
  const b=(x0,y0,z0,x1,y1,z1,c)=>{k.box(x0,y0,z0,x1,y1,z1,c);k.box(1-x1,y0,z0,1-x0,y1,z1,c)};
  /* the frame: back, body, then the opening cut for the plate */
  k.box(-18,5,0,19,42,0,G);
  k.box(-18,5,1,19,42,1,G);
  /* ears: small outward breaks at the top corners */
  b(-20,36,0,-18,42,1,G);b(-20,41,2,-19,42,2,D);
  /* the plate, recessed, with one diagonal reflection */
  k.box(-12,10,0,13,38,0,GL);
  for(let y=10;y<=38;y++){const a=-12+Math.round((y-10)*.82);for(let x=a;x<=a+2;x++)if(x>=-12&&x<=13)k.put(x,y,0,GB)}
  k.box(-12,10,1,13,38,1,GL);
  k.del(-12,10,1,13,38,1);
  /* inner shadow of the moulding: a dark ring round the plate */
  k.box(-13,9,1,14,9,1,S);k.box(-13,39,1,14,39,1,S);k.box(-13,10,1,-13,38,1,S);k.box(14,10,1,14,38,1,S);
  /* inner bead: a lighter gold ring, raised */
  k.box(-15,7,2,16,7,2,L);k.box(-15,41,2,16,41,2,L);k.box(-15,8,2,-15,40,2,L);k.box(16,8,2,16,40,2,L);
  /* raised outer moulding: two cells wide, in gold, proud to z3 on the rim */
  k.box(-18,5,2,19,6,2,D);k.box(-18,41,2,19,42,2,D);k.box(-18,7,2,-17,40,2,D);k.box(18,7,2,19,40,2,D);
  k.box(-18,5,3,19,5,3,G);k.box(-18,42,3,19,42,3,G);k.box(-18,5,3,-18,42,3,G);k.box(19,5,3,19,42,3,G);
  /* the swan-neck pediment: two arms rising from the corners toward the middle, broken at the centre, ends curled */
  for(let x=1;x<=19;x++){const yt=x>=14?44:x>=11?45:x>=8?46:x>=6?47:47;
    for(let y=43;y<=yt;y++){k.put(x,y,0,G);k.put(1-x,y,0,G)}
    k.put(x,yt,1,D);k.put(1-x,yt,1,D);k.put(x,43,1,D);k.put(1-x,43,1,D)}
  /* arm tops swell up toward the inner scroll */
  b(5,48,0,8,48,1,G);b(7,49,0,8,50,1,G);b(5,50,0,6,50,1,D);b(5,49,0,5,49,0,S);
  b(10,47,1,13,47,1,D);
  /* the cartouche: a scallop shell, fan ribs in long bands, on a plinth */
  k.box(-5,43,0,6,44,2,D);
  const hw={45:5,46:5,47:5,48:4,49:4,50:3,51:2,52:1};
  for(let y=45;y<=52;y++){const h=hw[y];for(let x=-h+1;x<=h;x++){const r=Math.abs(x-.5);const rib=(Math.floor(r)%2===0);k.put(x,y,1,rib?G:D);k.put(x,y,2,rib?D:L)}}
  k.box(0,53,1,1,53,2,L);
  /* the apron: a small scalloped shield under the frame, a drop at the point */
  const ah={4:11,3:10,2:8,1:5,0:1};
  for(let y=0;y<=4;y++){const h=ah[y];for(let x=-h+1;x<=h;x++){k.put(x,y,0,G);k.put(x,y,1,Math.abs(x-.5)>h-2.5||y===4?D:G)}}
  k.box(-4,2,2,5,3,2,D);k.box(0,0,2,1,0,2,D);
  return{V:k.V,unit:F.U,size:[2.415,3.105,.345],anchor:'wall'}});
})(PROPS);
