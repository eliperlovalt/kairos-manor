/* hallBench: a Jacobean oak settle-bench: low panelled back, scrolled end-boards, thick moulded seat, carved apron, turned front legs and a stretcher, a crimson squab */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('hallBench',F.info('hallBench'),o=>{const k=kit(),W=C.oak,WL=C.oakL,WD=F.dark(W,.25),R='#8c1d2b',RP='#c9a24a';
  /* end-boards: back post high, the top sweeping down to a scrolled front arm; a cut under for the feet */
  for(const s of[-1,1]){const x0=s<0?-18:17,x1=x0+2;
    for(let z=-6;z<=7;z++){const h=z<=-3?27:Math.round(27-(z+3)*.85);
      for(let y=0;y<=h;y++){if(y<=3&&z>-3&&z<5)continue;if(y<=15&&z>=5)continue;k.box(x0,y,z,x1,y,z,y===h?WL:W)}
      k.box(x0,h,z,x1,h,z,WL)}
    F.turn(k,x0+1.5,6,[[0,1,1.9],[2,5,1.4],[6,7,1.9],[8,11,1.5],[12,13,2],[14,15,1.5]],W);
    k.box(x0,16,5,x1,17,7,WL);
    for(let z=-2;z<=3;z++)for(let y=8;y<=15;y++)if(z===-2||z===3||y===8||y===15)k.put(s<0?x0-0:x1,y,z,WD)}
  k.box(-18,0,-6,-16,3,-4,W);k.box(17,0,-6,19,3,-4,W);
  /* stretcher between the end-boards, and a back rail low */
  k.box(-15,2,0,16,3,1,WL);
  /* seat board, thick, its front edge moulded */
  k.box(-15,7,-5,16,9,7,W);F.moulding(k,-15,16,-5,7,7,[[0,0,W],[1,1,WL],[2,1,W],[3,0,WL]]);
  k.box(-15,10,-5,16,10,-5,W);
  /* apron under the seat, carved: a bead line and drop pendants */
  k.box(-15,4,6,16,6,7,W);for(let x=-15;x<=16;x++){k.put(x,6,7,WL)}
  for(let x=-14;x<=15;x+=6){F.panel(k,'z',7,x,x+4,4,5,WD,WL)}
  for(let x=-15;x<=16;x+=1)if((x+15)%6===0)k.box(x,3,6,x+1,4,7,WL);
  /* the low panelled back: bottom rail, top rail, five stiles, four panels */
  k.box(-15,10,-6,16,13,-5,W);k.box(-15,24,-6,16,27,-5,W);
  k.box(-15,27,-6,16,27,-6,WL);k.box(-15,24,-4,16,24,-4,WL);
  for(const x of[-15,-9,-2,5,11,15])k.box(x,14,-6,x+1,23,-5,W);
  k.box(-15,14,-6,16,14,-5,W);
  for(const[a,b]of[[-13,-10],[-7,-3],[0,4],[7,10],[12,14]])F.panel(k,'z',-4,a,b,15,22,F.dark(W,.12),WL);
  /* squab cushion in the crimson, piped, buttoned two places */
  F.cushion(k,-14,10,-4,15,11,6,R,RP,'seat');
  for(const x of[-9,-3,3,9])k.put(x,11,1,F.dark(R,.35),'seat');
  const M=kit();
  for(const s of[-1,1]){const x0=s<0?-18:17;for(let z=-6;z<=7;z++){const h=z<=-3?27:Math.round(27-(z+3)*.85);for(let y=0;y<=h;y++){if(y<=3&&z>-3&&z<5)continue;if(y<=15&&z>=5&&z<=6)continue;M.box(x0,y,z,x0+2,y,z,W)}}M.box(x0,0,5,x0+2,15,7,W)}
  M.box(-15,2,0,16,3,1,WL);M.box(-15,4,6,16,9,7,W);M.box(-15,7,-5,16,9,5,W);M.box(-15,10,-6,16,27,-5,W);M.box(-14,10,-4,15,11,6,R,'seat');
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[2.185,1.61,0.805]}});
})(PROPS);
