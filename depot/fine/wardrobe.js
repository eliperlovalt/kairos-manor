/* wardrobe: a Georgian breakfront mahogany wardrobe, carved on the fine grid (MOVEABLES, 29 Nov): bracket feet and a moulded plinth, a row of drawers, a pair of tall fielded doors in the proud middle with a narrower door either side, brass handles and escutcheons, and a dentilled projecting cornice with a brass-topped pediment; the doors kept as 'door' */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('wardrobe',F.info('wardrobe'),o=>{const k=kit(),M=o.wood||C.mah,ML=F.lite(M,.2),MD=F.dark(M,.2),BR='#b8913a',GI='#c9a227',GD='#9c7a1c';
  const X0=-17,X1=18,Z0=-9,Z1=12;
  /* bracket feet and apron */
  for(const x of[X0,X1-3])for(const z of[Z0,Z1-3]){k.box(x,0,z,x+3,1,z+3,M);k.box(x,2,z,x+3,3,z+3,MD)}
  for(const x of[X0,X1-3]){k.box(x,0,Z1-3,x+3,1,Z1,M)}
  k.box(X0+4,2,Z0,X1-4,3,Z1,M);k.box(X0,3,Z0,X1,3,Z1,M);
  /* plinth */
  k.box(X0-1,4,Z0-1,X1+1,6,Z1+1,MD);k.box(X0,7,Z0,X1,8,Z1,M);F.moulding(k,X0,X1,Z0,Z1,8,[[0,1,ML]]);
  /* carcase and the proud middle */
  k.box(X0,9,Z0,X1,65,10,M);k.box(-7,9,11,8,65,12,M);
  /* stiles and rails in a lighter tone */
  k.box(X0,24,11,X1,24,11,ML);k.box(-7,24,12,8,24,12,ML);k.box(X0,64,11,X1,65,11,ML);k.box(-7,64,12,8,65,12,ML);
  /* doors: a face with a lighter frame, a recessed field and a raised fielded panel */
  const door=(x0,x1,z)=>{
    for(let x=x0;x<=x1;x++)for(let y=25;y<=63;y++){const e=x===x0||x===x1||y===25||y===63;k.put(x,y,z,e?ML:M,'door')}
    const a=x0+2,b=x1-2;
    const out=(y0,y1)=>{for(let x=a;x<=b;x++){k.put(x,y0,z+1,ML,'door');k.put(x,y1,z+1,ML,'door')}for(let y=y0;y<=y1;y++){k.put(a,y,z+1,ML,'door');k.put(b,y,z+1,ML,'door')}};
    out(28,38);out(41,60)};
  door(-6,0,12);door(1,7,12);door(-16,-9,11);door(10,17,11);
  /* brass: meeting handles and escutcheon, knobs on the side doors */
  for(const x of[0,1])k.box(x,42,13,x,45,13,BR);k.put(0,40,13,GI);k.put(1,40,13,GI);
  for(const x of[-9,10]){k.box(x,43,12,x,44,12,BR)}
  /* drawers: long and two short in the middle, a long one either side */
  F.drawer(k,'z',13,-6,7,11,16,M,ML,BR);
  F.drawer(k,'z',13,-6,0,18,22,M,ML,BR);F.drawer(k,'z',13,1,7,18,22,M,ML,BR);
  F.drawer(k,'z',12,-16,-9,11,22,M,ML,BR);F.drawer(k,'z',12,10,17,11,22,M,ML,BR);
  /* cornice: frieze, dentils, cove, projecting cap */
  k.box(X0-1,66,Z0-1,X1+1,66,Z1+1,M);
  k.box(X0-1,67,Z0-1,X1+1,67,Z1,MD);F.moulding(k,X0,X1,Z0,Z1,67,[[0,2,GD]]);
  for(let x=X0-2;x<=X1+2;x+=2)k.put(x,67,Z1+2,ML);
  k.box(X0-2,68,Z0-2,X1+2,68,Z1+2,M);
  k.box(X0-2,69,Z0-2,X1+2,70,Z1+2,ML);
  k.box(X0-3,71,Z0-3,X1+3,72,Z1+3,M);F.moulding(k,X0,X1,Z0,Z1,72,[[0,3,ML]]);
  /* pediment and finial over the middle */
  k.box(-6,73,0,7,74,Z1+2,M);k.box(-6,74,Z1+2,7,74,Z1+2,ML);
  F.ball(k,.5,75,Z1-3.5,1.4,BR);k.put(0,75,Z1+3,GI);k.put(1,75,Z1+3,GI);
  return{V:k.V,unit:F.U,size:[2.3,4.3,1.3]}});
})(PROPS);
