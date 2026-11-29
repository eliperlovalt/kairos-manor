/* musicStand: a Regency brass and mahogany duet music stand: three sabre legs on brass-capped feet, a turned mahogany column with a brass adjusting collar, and a tilted lyre rest with strung bars, a ledge and a sheet of music */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('musicStand',F.info('musicStand'),o=>{const B='#b8913a',BD=F.dark(B,.25),W=C.mah,WL=C.mahL,cx=.5,cz=.5,INK='#4a3f30',PAPER='#efe6cf';
  const build=(k,lite)=>{
  /* three sabre legs: one behind, two forward, each sweeping out from the column foot to a brass cap */
  const tips=[[.5,-5],[-6.5,5.5],[7.5,5.5]];
  for(const[tx,tz]of tips){for(let y=2;y<=9;y++){const s=(9-y)/7,t=Math.pow(s,1.7),x=cx+(tx-cx)*t,z=cz+(tz-cz)*t;F.disc(k,x,y,z,lite?.5:y>6?1.0:.6,W)}
    F.disc(k,tx,0,tz,lite?.5:1.1,B);if(lite)F.disc(k,tx,1,tz,.5,B)}
  /* the column: foot block, vase, rings, the brass collar where it adjusts, a slim brass upper shaft */
  F.turn(k,cx,cz,lite?[[7,8,1.2,WL],[9,18,.5],[19,21,1.2,B],[22,25,.5,B]]:[[7,8,1.8,WL],[9,9,1.5],[10,18,.9],[19,19,1.6,B],[20,20,1.6,BD],[21,21,1.6,B],[22,25,.6,B]],W);
  /* the lyre rest, tilted back: its plane steps back with the height */
  const zA=y=>Math.round(4-(y-27)*.3);
  const arm=y=>Math.round(1.2*Math.sin((y-27)/10*Math.PI));
  k.box(0,26,0,0,26,4,B);k.box(0,26,zA(27),0,36,zA(36),B);
  for(let y=27;y<=37;y++){const z=zA(y),a=lite?0:arm(y);k.put(-7+a,y,z,B);k.put(8-a,y,z,B);k.put(-7+a,y,z+1,B);k.put(8-a,y,z+1,B)}
  if(!lite)for(const x of[-5,6])k.box(x,28,zA(32),x,36,zA(32),BD);
  k.box(-7,37,zA(37),8,37,zA(37)+1,B);
  /* the ledge along the bottom, with a front lip */
  k.box(-8,27,zA(27),9,27,7,B);k.box(-8,28,7,9,28,7,B);
  /* the sheet of music, its staves as long dashes */
  for(let y=29;y<=35;y++)for(let x=-3;x<=4;x++)k.put(x,y,zA(y)+1,PAPER,'face');
  if(!lite)for(const y of[30,32,34])for(let x=-3;x<=4;x++)if((x+3)%4!==3)k.put(x,y,zA(y)+1,INK,'face')};
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[1,2.2,.9]}});
})(PROPS);
