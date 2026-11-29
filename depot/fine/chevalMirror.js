/* chevalMirror: a Regency mahogany cheval glass: a tall full-length plate (one pale reflection band) in a slim frame with a lighter bead, tilted back a step every few rows, pivoting on gilt bosses between two turned uprights (rings, urn finials) that stand on splayed sabre feet joined by a turned stretcher, brass castors */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('chevalMirror',F.info('chevalMirror'),o=>{const k=kit(),W=o.c||o.wood||'#5a2418',WL=F.lite(W,.22),G='#c9a227',GL='#bfd8e8',GB='#e3f0f8',B='#b8913a';
  /* symmetric about x=.5: x mirrors to 1-x */
  const m=(x0,y0,z0,x1,y1,z1,c)=>{k.box(x0,y0,z0,x1,y1,z1,c);k.box(1-x1,y0,z0,1-x0,y1,z1,c)};
  /* sabre feet: splayed fore and aft, brass castors at the four ends */
  m(-9,3,-1,-8,4,2,W);m(-9,2,-2,-8,2,3,W);m(-9,1,-3,-8,1,4,W);m(-9,0,-4,-8,0,5,W);
  m(-10,0,-4,-10,1,-3,W);m(-10,0,4,-10,1,5,W);
  for(const z of[-4,4])m(-10,0,z,-9,1,z+1,B);
  m(-10,2,-1,-7,4,2,W);
  /* the turned stretcher between the feet, a ring at its middle */
  k.box(-6,3,0,7,4,1,W);k.box(-1,3,-1,2,4,2,WL);
  /* the uprights: ringed, tapering, urn finial */
  for(const cx of[-8.5,9.5]){
    F.turn(k,cx,.5,[[5,6,1.6,WL],[7,10,1.2],[11,11,1.6,WL],[12,20,1],[21,21,1.4,WL],[22,26,1],[27,27,1.4,WL],[28,38,1],[39,39,1.5,WL]],W);
    F.finial(k,cx,40,.5,G,WL)}
  /* the frame and glass, tilted back one cell every 8 rows */
  const zo=y=>-Math.floor((y-9)/8);
  for(let y=9;y<=39;y++){const z=zo(y),edge=y<=10||y>=38;
    for(let x=-6;x<=7;x++){
      const side=x<=-5||x>=6;
      if(side||edge){k.put(x,y,z,W);k.put(x,y,z+1,(x===-5||x===6||y===10||y===38)&&!(side&&edge&&0)?WL:W)}
      else{k.put(x,y,z,W);const d=(x-.5)+(y-24);k.put(x,y,z+1,d>=-3&&d<=-1?GB:GL)}}}
  /* the gilt pivot bosses, outside the frame on the uprights' inner faces */
  m(-7,23,-1,-6,25,0,G);
  return{V:k.V,unit:F.U,size:[1.265,2.645,.575]}});
})(PROPS);
