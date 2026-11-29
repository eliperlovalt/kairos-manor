/* candelabra: a George III Sheffield-plate five-light candelabrum: gadrooned round base, fluted tapering column, vase top, four S-scrolled arms and a centre light; carved on the fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('candelabra',F.info('candelabra'),o=>{const S='#c0c7cf',D=F.dark(S,.25),L=F.lite(S,.3);
  const build=(k,lite)=>{
  /* base: stepped round foot, gadroon ring in a lighter tone */
  F.disc(k,.5,0,.5,4.6,D);if(lite)F.disc(k,.5,1,.5,3,S);else{F.ring(k,.5,1,.5,4.6,L,1.2);F.disc(k,.5,1,.5,3,S)}
  F.disc(k,.5,2,.5,2.2,D);
  /* tapering fluted column with rings */
  F.turn(k,.5,.5,lite?[[3,16,1,S]]:[[3,3,1.6,L],[4,7,1.3,S],[8,8,1.6,D],[9,12,1,S],[13,16,1,S]]);
  if(!lite)F.flute(k,.5,.5,4,7,1.3,S,D);
  /* vase top */
  F.turn(k,.5,.5,lite?[[17,23,1.2,S]]:[[17,17,1.5,L],[18,19,2,S],[20,20,1.5,D],[21,23,1,S]]);
  /* four S arms, mirrored about the centre */
  const A=[[2,18],[3,18],[4,17],[5,17],[6,16],[7,16],[2,20],[3,20],[4,20],[5,20],[5,21],[5,22]];
  for(const[x,y]of A){k.put(x,y,0,S);k.put(1-x,y,0,S)}
  const lamp=(x,y,h)=>F.lamp(k,x,y,0,{r:1.5,h,pan:lite?false:L,candle:'#f3ead2'});
  lamp(8,17,4);lamp(-7,17,4);lamp(5,23,4);lamp(-4,23,4);lamp(0,24,5)};
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[1,1.8,.6]}});
})(PROPS);
