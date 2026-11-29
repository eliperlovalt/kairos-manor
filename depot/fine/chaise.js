/* chaise: a Regency mahogany chaise longue in crimson silk, carved fine: high head-end rolling over outward, shaped half back sloping to the foot, low rolled foot, long buttoned seat with a round bolster, carved show-wood front rail, six legs on brass castors */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('chaise',F.info('chaise'),o=>{const k=kit(),S=o.c||'#7a1f2a',W='#5a2418',G='#d4af37',GI='#c9a227',WL=F.lite(W,.14),SD=F.dark(S,.2),BR='#b8913a';
  /* six legs: sabre-lean, brass castors */
  for(const[x,z,dx]of[[-8,-23,-1],[8,-23,1],[-8,-1,-1],[8,-1,1],[-8,20,-1],[8,20,1]]){F.cabrioleLean(k,x,z,9,dx,0,W,2);F.castorLean(k,x+(dx<0?-1:0),z,BR)}
  /* seat rails: front (x=9 side) and back, ends, and the carved show-wood front rail */
  k.box(-8,10,-24,9,13,23,W);
  k.box(9,9,-24,9,14,23,W);k.box(8,14,-24,9,14,23,WL);
  for(let z=-21;z<=19;z+=5){k.box(9,11,z,9,12,z+1,G)}   /* gilt paterae along the rail */
  k.box(9,10,-24,9,10,23,F.dark(W,.25));
  /* seat: piped squab, buttoned crimson top */
  F.cushion(k,-7,14,-22,7,17,14,S,SD,'seat');
  F.buttoned(k,-6,6,-21,13,17,S,4,'seat');
  /* low rolled foot end */
  k.box(-8,14,-24,9,15,-23,W);k.box(-7,16,-24,8,18,-23,S);
  for(let x=-7;x<=8;x++){k.put(x,19,-24,x%4===0?SD:S);k.put(x,19,-23,S)}
  k.box(-8,16,-24,-8,19,-23,W);k.box(9,16,-24,9,19,-23,W);k.box(-8,19,-24,9,19,-24,W);
  /* half back along the x=-8 side, sloping from head to foot */
  for(let z=-20;z<=17;z++){const t=22+Math.round((z+20)/37*8)+(z%12===0?0:0);
    k.box(-8,18,z,-6,t,z,S);
    k.put(-8,t+1,z,W);k.put(-7,t+1,z,W);k.put(-6,t+1,z,WL);
    if(z%4===0&&z>-19&&z<16)k.put(-5,Math.round((t+18)/2),z,SD)}
  for(let z=-20;z<=17;z+=6)k.box(-8,18,z,-8,19,z,W);
  k.box(-8,18,-21,-6,23,-21,W);k.box(-8,23,-22,-7,23,-22,W);  /* back's foot end post */
  /* head end: padded board and the roll over outward */
  k.box(-8,14,16,9,31,19,S);
  k.box(-8,14,16,-8,33,19,W);k.box(9,14,16,9,33,19,W);
  k.box(-7,14,20,8,14,20,W);
  F.buttonedV(k,'z',20,-7,8,15,28,S,4);k.box(-7,14,20,8,14,20,W);
  for(let y=15;y<=28;y++){k.put(-7,y,20,W);k.put(8,y,20,W)}
  /* the roll: a cylinder along x, centre y 31.5, z 20.5 */
  for(let x=-8;x<=9;x++)for(let y=28;y<=35;y++)for(let z=16;z<=23;z++){const d=Math.hypot(y-31.5,z-20);if(d<=3.6+.01&&d>=0)k.put(x,y,z,x===-8||x===9?W:(d>2.7?F.lite(S,.1):S))}
  for(let x=-8;x<=9;x+=1)k.put(x,35,19,W);
  k.box(-8,35,16,9,35,17,W);
  /* bolster at the head: round cushion along x */
  for(let x=-6;x<=7;x++)for(let y=17;y<=24;y++)for(let z=10;z<=16;z++)if(Math.hypot(y-20.5,z-13.5)<=3.4)k.put(x,y,z,(x===-6||x===7)?G:(Math.hypot(y-20.5,z-13.5)>2.5?F.lite(S,.12):S));
  return{V:k.V,unit:F.U,size:[1,2,2.8]}});
})(PROPS);
