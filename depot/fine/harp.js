/* harp: an Erard double-action concert harp, 1912, gilt: a fluted pillar with a crowned capital, the S of the harmonic curve, a slanting cream soundbox with a gilt border, a fan of strings (crimson Cs), a gilt base on four feet with seven brass pedals; carved on the fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('harp',F.info('harp'),o=>{const G='#c9a227',D='#9c7a1c',CR='#efe6cf',BR='#b8913a',RD='#a3202e';
  const zf=y=>Math.round(27-((y-7)>>2<<2)*24/50);                 /* front edge of the soundbox at height y */
  const neck=z=>{const t=(z+4)/34;return Math.round(58.5+7*t*t*(3-2*t))};   /* the harmonic curve, an S */
  const build=(k,lite)=>{
    /* base on four feet, moulded, with seven brass pedals at its front */
    for(const x of[-4,4])for(const z of[14,31])k.box(x,0,z,x+1,1,z+1,D);
    k.box(-4,2,14,5,3,32,G);k.box(-3,4,15,4,4,31,D);k.box(-4,5,14,5,5,32,G);
    for(let i=0;i<7;i++)k.box(-3+i,i%2?2:3,33,-3+i,i%2?3:4,33,BR);
    k.box(-3,3,32,3,4,32,D);
    /* the pillar: a fluted gilt column on a plinth and a collar */
    k.box(-2,6,28,3,7,33-1,D);F.disc(k,.5,8,30,2.8,G);
    if(lite)k.box(-1,9,28,2,60,32,G);else F.flute(k,.5,30,9,60,2.3,G,D);
    F.disc(k,.5,61,30,2.8,D);F.disc(k,.5,62,30,3,G);
    /* the crown capital: a flaring bowl, a rim, and four small gilt figures round a boss */
    F.disc(k,.5,63,30,2.7,G);F.disc(k,.5,64,30,3,G);F.disc(k,.5,65,30,3,D);F.disc(k,.5,66,30,2.3,G);
    k.box(0,67,30,1,68,31,G);
    for(const x of[-1,2])for(const z of[28,32]){k.box(x,67,z,x,68,z,G);k.put(x,69,z,CR)}
    /* the neck: a curved bar from the capital back to the soundbox */
    for(let z=-4;z<=29;z++){const y=neck(z);k.box(-1,y-1,z,2,y+1,z,G);if(!lite)k.put(0,y+2,z,D),k.put(1,y+2,z,D)}
    /* the soundbox: slanting, widening downward, cream with a gilt border */
    for(let y=7;y<=57;y++){const f=zf(y),b=f-7-Math.round(((57-y)>>3<<3)*5/50),w=Math.round(((57-y)>>4<<4)*2/50),x0=-1-w,x1=2+w;
      for(let x=x0;x<=x1;x++)for(let z=b;z<=f;z++){
        const edge=y===7||y===57||z===b||z===f||x===x0||x===x1;
        const onSide=x===x0||x===x1,border=onSide&&(z<=b+1||z>=f-1||y<=8||y>=56);
        k.put(x,y,z,z===f&&x===0?G:onSide&&!border?CR:border||z===b||y===7||y===57?G:edge?CR:CR)}}
    /* strings from the soundboard up to the neck; every seventh, a crimson C */
    let n=0;for(let z=5;z<=27;z+=lite?1:2){const y0=Math.round(7+(27-z)*50/24)+1,y1=neck(z)-2;k.box(0,y0,z,0,y1,z,lite?CR:(n%7===0?RD:CR));n++}
  };
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[.6,4,2]}});
})(PROPS);
