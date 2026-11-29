/* lanternPendant: a Georgian brass and glass hall lantern on a chain: ringed canopy with finials, smoke bell, glazed square body with corner posts and glazing bars, three candles, a base cup and pendant drop; carved on the fine grid, old box and anchor kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('lanternPendant',F.info('lanternPendant'),o=>{const GL='#bfd8e8',BR='#b8913a',GD='#9c7a1c',CA='#f4f1ea';
  const a=-4,b=5;
  const build=(k,lite)=>{
  /* chain and the ring it hangs from */
  if(lite)k.box(0,50,0,0,59,0,GD);else F.chain(k,0,0,50,59,GD);F.ring(k,.5,60,.5,2,BR,1.2);F.ring(k,.5,61,.5,2,BR,1.2);
  /* canopy: a wide dished plate with a rim, a crown above, four small finials on its rim */
  F.disc(k,.5,44,.5,6.5,GD);F.ring(k,.5,45,.5,6.5,BR,1.3);F.disc(k,.5,45,.5,4,BR);
  F.turn(k,.5,.5,[[46,47,3,BR],[48,48,2.2,GD],[49,49,1.5,BR]]);
  if(!lite)for(const[x,z]of[[-5,-5],[6,-5],[-5,6],[6,6]])F.turn(k,x,z,[[46,46,1.2,BR],[47,48,.6,GD]]);
  /* roof: stepped pyramid from the cornice up to the canopy */
  k.box(-5,37,-5,6,37,6,BR);k.box(-4,38,-4,5,38,5,GD);k.box(-3,39,-3,4,40,4,BR);k.box(-2,41,-2,3,42,3,GD);k.box(-1,43,-1,2,43,2,BR);
  /* glazed body: four panes, each face glass with brass frame, bars and corner posts */
  const y0=17,y1=36;
  for(let y=y0+1;y<=y1;y++)for(let t=a+1;t<=b-1;t++){
    const bar=(t===0||t===1)||(!lite&&(y===26||y===27));
    const c=bar?BR:GL;
    k.put(t,y,a,c);k.put(t,y,b,c);k.put(a,y,t,c);k.put(b,y,t,c)}
  for(const[x,z]of[[a,a],[b,a],[a,b],[b,b]])k.box(x,y0,z,x,y1,z,BR);
  /* base plate and moulded lip, base cup, pendant drop */
  k.box(a,16,a,b,16,b,BR);k.box(a-1,15,a-1,b+1,15,b+1,GD);
  F.turn(k,.5,.5,[[13,14,2.6,BR],[11,12,1.6,GD],[10,10,.8,BR]]);
  /* smoke bell inside the roof, over the lights */
  F.turn(k,.5,.5,[[33,33,3.4,GD],[34,34,2.6,GD],[35,36,1.4,BR]]);
  /* three candles on a drip pan */
  F.disc(k,.5,17,.5,3.6,GD);
  F.lamp(k,-1,17,0,{pan:false,candle:CA,h:8});F.lamp(k,2,17,0,{pan:false,candle:CA,h:8});F.lamp(k,0,17,2,{pan:false,candle:CA,h:8});
  };
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[.8,3.6,.8],anchor:'top'}});
})(PROPS);
