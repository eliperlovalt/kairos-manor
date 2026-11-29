/* chandelierGilt: a Georgian carved-giltwood hall chandelier: canopy and chain, a turned stem of baluster swells and collars, a gadrooned bowl with acorn finial, two tiers of thick S-scrolled arms (8 over 6) drawn in 2x2 blocks, each with drip pan, candle and flame, acanthus leaves at the arm roots; old box and anchor kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('chandelierGilt',F.info('chandelierGilt'),o=>{const G=C.gilt,D=C.giltD,L=F.lite(C.gilt,.3),CA='#f3ead2',TAU=Math.PI*2;
  const build=(k,lite)=>{
  /* canopy and chain */
  F.turn(k,.5,.5,[[61,61,3.2,G],[60,60,2.4,D]]);
  if(lite)k.box(0,52,0,0,58,0,D);else F.chain(k,0,0,52,58,D);
  /* the stem: collars and baluster swells */
  F.turn(k,.5,.5,lite?[[50,51,2,L],[32,49,1.6,G],[44,47,2.6,G]]:[[50,51,2.2,L],[48,49,1.4,G],[45,47,2.6,G],[43,44,1.6,D],[41,42,2.2,L],[37,40,1.5,G],[35,36,2.4,D],[32,34,1.6,G]]);
  /* gadrooned bowl: sixteen lobes in two tones, then an acorn finial */
  const prof=lite?[[30,3],[29,3],[28,5.5],[27,5.5],[26,5.5],[25,5.5],[24,5.5],[23,3],[22,3],[21,3]]:[[30,3],[29,3],[28,5],[27,5],[26,6.3],[25,6.3],[24,5],[23,5],[22,3],[21,3]];
  for(const[y,r]of prof.filter((p,i)=>i%1==0))for(let x=Math.floor(.5-r);x<=Math.ceil(.5+r);x++)for(let z=Math.floor(.5-r);z<=Math.ceil(.5+r);z++){
    const d=Math.hypot(x-.5,z-.5);if(d>r+.01)continue;
    const a=Math.atan2(z-.5,x-.5),s=Math.floor((a+Math.PI)/TAU*8)%2;
    k.put(x,y,z,G)}
  F.turn(k,.5,.5,lite?[[18,20,1.5,G]]:[[20,20,1.8,L],[18,19,1.5,G],[17,17,1,D],[16,16,.5,L]]);
  k.put(0,23,0,G);
  /* the arms: S-scrolls in 2x2x2 blocks, rising from the stem to a drip pan */
  const tier=(n,r0,R,yb,rise,ph)=>{
    for(let a=0;a<n;a++){if(lite&&n===6&&a%2)continue;const t=a/n*TAU+ph,c=Math.cos(t),s=Math.sin(t),seen=new Set();
      const steps=Math.ceil(R*1.1);
      for(let i=0;i<=steps;i++){const u=i/steps,r=r0+(R-r0)*u,y=yb+rise*u-(lite?1.6:2.5)*Math.sin(TAU*u)*(1-.35*u);
        const bx=Math.floor((c*r)/2)*2,bz=Math.floor((s*r)/2)*2,by=Math.floor(y/2)*2,key=bx+','+by+','+bz;
        if(seen.has(key))continue;seen.add(key);
        k.box(bx,by,bz,bx+1,by+1,bz+1,G)}
      /* acanthus leaf scroll where the arm leaves the stem */
      const ax=Math.floor(c*(r0+3)/2)*2,az=Math.floor(s*(r0+3)/2)*2;
      if(!lite&&n===8)k.box(ax,Math.floor(yb/2)*2-2,az,ax+1,Math.floor(yb/2)*2-1,az+1,L);
      /* drip pan, candle, flame at the tip */
      const tx=Math.round(c*R),tz=Math.round(s*R),ty=Math.floor((yb+rise)/2)*2+2;
      if(lite){k.box(tx-1,ty,tz-1,tx+2,ty,tz+2,D);k.box(tx,ty+1,tz,tx,ty+2,tz,CA);k.put(tx,ty+3,tz,C.flame,'flame')}else F.lamp(k,tx,ty,tz,{pan:D,candle:CA,h:4,r:2});
      }};
  tier(8,4.5,21,26,8,0);
  tier(6,3,7,40,5,Math.PI/6);
  };
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[2.6,3.6,2.6],anchor:'top'}});
})(PROPS);
