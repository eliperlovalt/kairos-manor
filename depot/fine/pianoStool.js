/* pianoStool: a Victorian rosewood revolving piano stool: round buttoned crimson seat, turned column with screw collar, four splayed cabriole legs on brass castors */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('pianoStool',F.info('pianoStool'),o=>{const k=kit(),W=o.c||'#2e1a14',W2=F.lite(W,.16),R='#8a1a1a',cx=.5,cz=.5,BR='#b8913a';
  /* seat: board, deep cushion, piping, buttons */
  F.disc(k,cx,10,cz,6.4,W);
  for(let y=11;y<=13;y++)F.disc(k,cx,y,cz,y===13?6.7:6.5,R,'seat');
  F.ring(k,cx,13,cz,6.7,F.lite(R,.25),1.3,'seat');
  for(const[x,z]of[[0,0],[-3,0],[4,1],[0,-3],[1,4]])k.put(x,13,z,F.dark(R,.4),'seat');
  /* column, collar, boss */
  F.turn(k,cx,cz,[[8,9,2.4,W2],[7,7,1.2,W],[5,6,1.6,W],[4,4,2.2,W2],[3,3,1.6,W]],W);
  F.disc(k,cx,9,cz,3.3,W);
  /* four splayed cabriole legs */
  for(const[sx,sz]of[[1,1],[-1,1],[1,-1],[-1,-1]]){
    for(let y=2;y<=7;y++){const t=(7-y)/5,r=1.6+t*3.4+Math.sin(t*Math.PI)*.5,x=Math.round(cx+sx*r*.72-.5),z=Math.round(cz+sz*r*.72-.5);
      k.box(x,y,z,x+(y>=5?1:0),y,z+(y>=5?1:0),y>=6?W2:W)}
    const fx=Math.round(cx+sx*5*.72),fz=Math.round(cz+sz*5*.72);
    k.box(fx,0,fz,fx+1,1,fz+1,BR)}
  return{V:k.V,unit:F.U,size:[.805,.805,.805]}});
})(PROPS);
