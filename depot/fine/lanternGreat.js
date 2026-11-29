/* lanternGreat: the great hall lantern of 1912, a Pugin-Georgian octagonal lantern in gilt bronze and glass: canopy and hook, a heavy chain of plate links, a ball finial on a stepped octagonal roof ringed with eight crockets, an octagonal glazed cage with pointed-arch panes and corner posts, seven candle-lamps on a gilt branch, a bowl and a long turned pendant drop; anchored from its top */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('lanternGreat',{label:'Great hall lantern',room:'The Great Hall',act:'light',hang:true,ceiling:true},o=>{
  const GL='#bfd8e8',G=C.gilt,D=C.giltD,L=F.lite(C.gilt,.3),BR='#8a6a3a',CA='#f3ead2';
  const S=Math.SQRT2;
  const build=(k,lite)=>{
  /* an octagon of apothem A on block (2x2) centres, so the diagonals step in twos */
  const oct=(bu,bw,A)=>Math.max(Math.abs(bu),Math.abs(bw),(Math.abs(bu)+Math.abs(bw))/S)<=A+.01;
  /* near: blocks laid symmetric about the middle (cells -17..18); middle copy: pairs aligned to the halving grid (cells -16..17) so it halves clean */
  const base=-17,bq=(v,q)=>{const x0=q*Math.floor((v-base)/q)+base;return x0+(q-1)/2-.5};
  const Q4=4,QC=lite?4:2;
  const fill=(y0,y1,A,c,q)=>{q=q||Q4;A-=(q-2)/2;for(let x=-17;x<=18;x++)for(let z=-17;z<=18;z++)if(oct(bq(x,q),bq(z,q),A))for(let y=y0;y<=y1;y++)k.put(x,y,z,c)};
  const ring=(y0,y1,A,c,q)=>{q=q||Q4;A-=(q-2)/2;for(let x=-17;x<=18;x++)for(let z=-17;z<=18;z++){const u=bq(x,q),w=bq(z,q);if(oct(u,w,A)&&!oct(u,w,A-q))for(let y=y0;y<=y1;y++)k.put(x,y,z,c)}};
  /* pendant drop (a turned bead and spindle) and the bowl, in boxes and octagons */
  if(lite){k.box(0,0,0,1,9,1,G);k.box(-2,10,-2,3,11,3,D)}else{k.box(0,0,0,1,2,1,G);k.box(-1,3,-1,2,5,2,D);k.box(0,6,0,1,9,1,G);k.box(-1,10,-1,2,10,2,D)}
  if(lite)fill(11,17,7,G);else{fill(11,12,3,G);fill(13,14,5,D);fill(15,16,7,G);fill(17,17,9,D)}
  fill(18,19,17,D);
  /* the cage: glass panes with pointed heads, gilt posts, top and bottom rings */
  const y0=22,y1=58,spring=44,H=y1+.5-spring;
  for(let x=-17;x<=18;x++)for(let z=-17;z<=18;z++){const u=bq(x,QC),w=bq(z,QC);if(!(oct(u,w,17-(QC-2)/2)&&!oct(u,w,15-(QC-2)/2-(QC-2))))continue;
    const ang=Math.round(Math.atan2(w,u)/(Math.PI/4))*Math.PI/4,t=-u*Math.sin(ang)+w*Math.cos(ang),at=Math.abs(t);
    for(let y=y0;y<=y1;y++){let c;
      if(at>6)c=G;
      else{const d=Math.max(0,(Math.round(y/(lite?8:4))*(lite?8:4)-spring)/H),hw=5.6*(1-Math.pow(d,1.7));
        c=y===spring&&!lite?G:at<=hw?GL:(y>spring&&!lite?L:G)}
      k.put(x,y,z,c)}}
  ring(20,21,17,G,QC);ring(59,60,17,G,QC);
  fill(61,61,17,D);if(!lite)fill(62,62,16,L);
  /* seven candle-lamps on a gilt branch: a stem, a ring, six arms, one lamp on top */
  k.box(0,22,0,1,49,1,G);if(!lite){k.box(-1,22,-1,2,23,2,D);k.box(-1,30,-1,2,31,2,L);k.box(-1,40,-1,2,41,2,L);k.box(-1,48,-1,2,49,2,D)}
  const lp=(x,y,z)=>{if(lite){x&=~1;z&=~1;k.box(x,y,z,x+1,y,z+1,G);k.box(x,y+1,z,x+1,y+4,z+1,CA);k.box(x,y+5,z,x+1,y+6,z+1,C.flame,'flame')}else{F.lamp(k,x,y+1,z,{candle:CA,h:7,pan:false})}};
  for(let i=0;i<6;i++){if(lite&&i%2)continue;const a=i*Math.PI/3,x=Math.round(8*Math.cos(a)),z=Math.round(8*Math.sin(a));
    if(!lite)k.box(Math.min(0,x),36,Math.min(0,z),Math.max(1,x+1),36,Math.max(1,z+1),G);lp(x,37,z)}
  lp(0,50,0);
  /* roof: a stepped octagonal pyramid, a ball, the crown of eight crockets round its foot */
  if(lite){fill(63,70,16,G);fill(71,78,8,D)}else for(let i=0;i<4;i++)fill(63+4*i,66+4*i,16-4*i,i%2?D:G);
  k.box(-2,78,-2,3,83,3,G);if(!lite)k.box(-1,84,-1,2,84,2,G);k.box(0,85,0,1,86,1,D);
  for(let i=0;i<8;i++){if(lite&&i%2)continue;const a=i*Math.PI/4,x=Math.round(15*Math.cos(a)),z=Math.round(15*Math.sin(a));
    if(lite){k.box(x&~1,63,z&~1,(x&~1)+1,74,(z&~1)+1,L)}else{k.box(x,63,z,x+1,72,z+1,D);k.box(x-1,73,z-1,x+2,74,z+2,L)}}
  /* chain of plate links, alternating, 2 blocks long, from the ball to the canopy */
  if(lite)k.box(0,87,0,1,112,1,G);else for(let y=87,j=0;y<113;y+=5,j++){const c=j%2?D:G;if(j%2)k.box(-1,y,0,2,y+2,0,c);else k.box(0,y,-1,0,y+2,2,c);k.put(0,y+3,0,L)}
  /* canopy and hook */
  fill(113,113,5,D);fill(114,114,4,G);fill(115,116,2,L);
  k.box(lite?-2:-1,117,lite?-2:-1,lite?3:2,118,lite?3:2,D);k.box(0,119,0,1,121,1,G)};
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,anchor:'top',glow:true,size:[2.1,7,2.1]}});
})(PROPS);
