/* sconce: a Georgian giltwood girandole: a shield backplate with a mirror and a shell, cresting, two S-scrolled arms to drip pans and candles, a pendant finial; fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('sconce',F.info('sconce'),o=>{const k=kit(),G=C.gilt,D=C.gold,CN='#efe0b8',GL='#b9c6c8';
  const m=(x,y,z,c)=>{k.put(x,y,z,c);k.put(-x,y,z,c)};
  /* the shield: half-width by row, pointed below, shouldered above */
  const hw={46:0,47:1,48:2,49:2,50:3,51:3,52:3,53:3,54:3,55:3,56:2,57:2};
  for(let y=46;y<=57;y++){const h=hw[y];for(let x=-h;x<=h;x++){const edge=Math.abs(x)===h||y===46||y===57;k.put(x,y,0,edge?D:G);if(edge)k.put(x,y,1,D)}}
  /* the mirror plate with a gilt frame, and the shell above it */
  k.box(-1,50,1,1,53,1,G);k.box(0,51,1,0,52,1,GL);k.box(-0,51,1,0,52,1,GL);
  m(1,54,1,D);k.put(0,55,1,D);m(1,55,1,G);
  /* cresting */
  k.box(-1,58,0,1,58,0,D);k.put(0,59,0,D);
  /* pendant finial */
  k.put(0,45,0,D);k.put(0,44,0,G);
  /* S-arms in a smooth curve, out from the lower plate and up to the pans */
  const arm=[[3,48,0],[4,48,1],[5,48,1],[5,49,1],[6,49,1],[6,50,1],[6,51,1],[7,51,1],[7,51,2],[7,51,3],[4,47,1],[5,47,1]];
  for(const[x,y,z]of arm)m(x,y,z,G);
  m(4,49,1,D);
  /* pans, candles and flames; left one nudged to reach cell -8 */
  F.lamp(k,7,52,3,{pan:'#9c7a1c',candle:CN,r:2.2,h:4});
  F.lamp(k,-7,52,3,{pan:'#9c7a1c',candle:CN,r:2.2,h:4});
  return{V:k.V,unit:F.U,size:[1,3.4,.3],anchor:'wall'}});
})(PROPS);
