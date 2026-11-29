/* coatStand: a turned mahogany hall stand: four splayed feet, a collared pole, a drip tray, a lower umbrella ring, curled S-hooks above, with a dark overcoat on one hook, an umbrella in the ring and a bowler crowning the pole */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('coatStand',F.info('coatStand'),o=>{const W='#4a3020',S='#3a3a44',D='#2a2420',WL=F.lite(W,.18),cx=1.5,cz=.5;
  const build=(k,lite)=>{
  /* four splayed feet: a rising shoulder at the pole, a long low run */
  k.box(-6,0,0,-1,1,1,W);k.box(4,0,0,9,1,1,W);k.box(1,0,-6,2,1,-1,W);k.box(1,0,2,2,1,7,W);
  if(!lite){k.box(-2,2,0,-1,3,1,W);k.box(4,2,0,5,3,1,W);k.box(1,2,-2,2,3,-1,W);k.box(1,2,2,2,3,3,W)}
  /* the drip tray: a dark dish */
  F.disc(k,cx,4,cz,3,D);
  /* the turned pole: collars and a shaft */
  F.turn(k,cx,cz,lite?[[4,45,.8,W]]:[[4,7,.8,W],[8,8,1.6,WL],[9,19,.8,W],[20,21,1.6,WL],[22,39,.8,W],[40,41,1.6,WL],[42,45,.8,W]],W);
  /* the lower ring of umbrella hooks */
  F.ring(k,cx,21,cz,lite?3.2:3.4,W,1);
  /* four S-hooks: out, up, curled out at the tip */
  k.box(-3,42,0,0,42,0,W);k.box(-3,43,0,-3,45,0,W);if(!lite)k.box(-4,45,0,-4,45,0,W);
  k.box(3,42,0,6,42,1,W);k.box(6,43,0,6,45,1,W);
  if(!lite){k.box(1,42,-4,2,42,-1,W);k.box(1,43,-4,2,45,-4,W)}
  k.box(1,42,2,2,42,5,W);k.box(1,43,5,2,45,5,W);
  /* the overcoat on the right hook: velvet collar, two tones */
  k.box(4,38,0,9,39,2,S);k.box(4,40,0,9,41,2,D);
  k.box(4,14,0,9,37,1,S);k.box(4,14,0,9,16,1,D);
  /* the umbrella in the ring, crook handle at the top */
  k.box(-2,6,0,-2,34,0,D);if(!lite)k.box(-2,35,0,-1,35,0,WL);
  /* the bowler crowning the pole */
  F.disc(k,cx,46,cz,3,D);if(!lite)F.disc(k,cx,47,cz,2,D);k.box(1,48,0,2,48,1,D)};
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[1.035,2.875,.805]}});
})(PROPS);
