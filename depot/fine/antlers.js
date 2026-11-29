/* antlers: a royal twelve-pointer's antlers on a carved oak heater shield: moulded edge, dark field, brass date plate, skull plate, beams curving out and back, brow, bez and trez tines, a crown of points; fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('antlers',F.info('antlers'),o=>{const k=kit(),A='#d8c9a0',T='#8a6f45',W=C.oak,D='#5b3a22',FD=F.dark('#5b3a22',.15),B=C.brass;
  const m=(x,y,z,c)=>{k.put(x,y,z,c);k.put(1-x,y,z,c)};
  const mb=(x0,y0,z0,x1,y1,z1,c)=>{k.box(x0,y0,z0,x1,y1,z1,c);k.box(1-x1,y0,z0,1-x0,y1,z1,c)};
  /* the shield: half-width by row (right half), pointed below; dark field, moulded edge */
  const hw=y=>y<=3?4:y<=8?7:9;
  const E=F.lite(W,.12);
  for(let y=0;y<=21;y++){const h=hw(y);for(let x=1;x<=h;x++){const edge=x===h||y===0||y===21;m(x,y,0,edge?E:D);if(x===h&&y>=4)m(x,y,1,E)}}

  /* the brass plate for the date of the stalk */
  mb(1,3,1,3,5,1,B);
  /* the skull plate: forehead, brow ridge and nose tapering down */
  mb(1,13,1,4,20,3,'#e8dcc0');mb(1,9,1,2,12,2,'#e8dcc0');
  /* the beams: 2 thick, out and up, curving back then in; runs of straight steps */
  const run=(x0,y0,z,x1,y1)=>{ /* a 2x2 beam segment from (x0,y0) to (x1,y1) as stepped boxes */
    const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));
    let px=x0,py=y0;for(let i=1;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);
      if(x!==px||i===n){mb(Math.min(px,x),Math.min(py,y),z,Math.max(px,x)+1,Math.max(py,y)+1,z,A);px=x;py=y}}};
  const beam=[[4,19,3],[11,22,3],[17,26,3],[19,31,3]];
  for(let i=1;i<beam.length;i++)run(beam[i-1][0],beam[i-1][1],beam[i][2],beam[i][0],beam[i][1]);
  const tine=(x,y,z,dx,len,dz,w)=>{w=w||1;for(let i=0;i<len;i++){const xx=x+Math.round(dx*i/len),zz=z+Math.round(dz*i/len);mb(xx,y+i,zz,xx+w-1,y+i,zz,i>=len-1?T:A)}};
  /* brow, bez and trez tines forward and up off the beam */
  mb(5,20,3,6,23,5,A);
  mb(10,22,4,10,27,5,A);mb(10,28,5,10,28,5,T);
  mb(14,25,4,14,31,5,A);mb(14,32,5,14,32,5,T);
  /* surroyal outward at the bend */
  mb(18,27,3,21,28,3,A);mb(21,29,3,21,29,3,T);
  /* the crown: points at the top */
  mb(18,32,3,18,33,4,A);mb(19,32,4,19,33,4,A);mb(20,31,3,20,32,3,T);
  /* the middle tier: a plainer shield, skull, beams and three tines */
  const M=kit(),n2=(x,y,z,c)=>{M.put(x,y,z,c);M.put(1-x,y,z,c)};
  for(let y=0;y<=21;y++){const h=hw(y);for(let x=1;x<=h;x++)n2(x,y,0,(x===h||y===0||y===21)?E:D)}
  for(let y=9;y<=20;y++)for(let x=1;x<=(y>12?4:2);x++)n2(x,y,1,'#e8dcc0');
  for(let x=1;x<=3;x++)n2(x,4,1,B);
  for(const[x0,y0,x1,y1]of[[4,19,11,21],[11,21,17,25],[17,25,19,30]])for(let x=x0;x<=x1;x++){const y=Math.round(y0+(y1-y0)*(x-x0)/(x1-x0));for(let dy=0;dy<2;dy++)n2(x,y+dy,3,A)}
  for(const[x,y0,y1]of[[5,20,24],[10,22,28],[14,25,32]])for(let y=y0;y<=y1;y++)n2(x,y,4,y===y1?T:A);
  for(let x=18;x<=21;x++)n2(x,28,3,A);n2(21,29,3,T);n2(19,33,3,A);n2(19,32,3,A);n2(19,31,3,A);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[2.4,1.9,.3],anchor:'wall'}});
})(PROPS);
