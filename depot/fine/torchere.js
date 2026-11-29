/* torchere: a George II carved giltwood torchere: three scrolled feet on a triangular base, a turned gilt shaft with knops, a drip dish and a five-light candelabrum on scrolled arms; carved on the fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('torchere',F.info('torchere'),o=>{const G='#c9a227',D='#9c7a1c',B='#b8913a';
  const build=(k,lite)=>{const g=lite?G:D,b=lite?G:B;
  /* an octagonal section of half-width h about the shaft's middle (cells 1 and 2): two crossed boxes, corners cut */
  const oct=(y0,y1,h,c)=>{k.box(1-h,y0,2-h,2+h,y1,1+h,c);k.box(2-h,y0,1-h,1+h,y1,2+h,c)};
  /* three feet, front pair and one behind, each a leg rising from the plinth, running low along the floor, and curling up at the toe */
  const T=[[-8,10],[10,10],[1,-8]];
  for(const[tx,tz]of T){const f=t=>[Math.round(1+(tx-1)*t),Math.round(1+(tz-1)*t)],m=f(.45),l=f(.75);
    if(!lite)k.box(m[0],3,m[1],m[0]+2,4,m[1]+2,G);k.box(l[0],0,l[1],l[0]+1,1,l[1]+1,G);k.box(tx,0,tz,tx+1,4,tz+1,G)}
  oct(4,5,lite?2:3,G);k.box(0,6,0,3,7,3,g);
  /* the shaft: a turned column, knopped */
  k.box(0,8,0,3,52,3,G);if(!lite){oct(21,23,2,D);oct(39,41,2,D)}
  /* the dish, a drip tray */
  oct(53,54,lite?3:4,G);k.box(0,55,0,3,56,3,G);
  /* stem to the centre light */
  k.box(1,57,1,2,64,2,G);
  /* scrolled arms in the front plane, each a bar out from the stem curling up to its lamp; the inner light rises higher */
  const mx=(x0,x1,y0,y1,c)=>{k.box(x0,y0,1,x1,y1,1,c);k.box(3-x1,y0,1,3-x0,y1,1,c)};
  mx(3,9,57,57,G);if(!lite)mx(8,9,56,56,G);mx(9,9,58,60,G);mx(5,5,58,63,G);
  const L=(x,y,h)=>F.lamp(k,x,y,1,{r:1.2,h,pan:lite?false:B});
  L(1,66,7);L(5,64,4);L(-2,64,4);L(9,61,3);L(-6,61,3)};
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[1.265,4.37,1.265]}});
})(PROPS);
