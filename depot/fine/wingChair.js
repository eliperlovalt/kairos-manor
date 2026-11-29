/* wingChair: the Victorian club wing chair in dark brown leather, carved fine: deep-buttoned high back, wings at head height, low rolled arms with brass nailheads, thick seat cushion, cream antimacassar, short turned front legs on brass castors; old box and seat height kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('wingChair',F.info('wingChair'),o=>{const k=kit(),S=o.c||'#5a2a1e',S2=F.lite(S,.1),S3=F.dark(S,.3),L=C.wal,B=C.brass,A=o.c2||'#e9dfc4';
  const m=x=>1-x;
  const bx=(x0,y0,z0,x1,y1,z1,c,p)=>{k.box(x0,y0,z0,x1,y1,z1,c,p);k.box(m(x1),y0,z0,m(x0),y1,z1,c,p)};
  /* front legs: short turned, on brass castors; back legs plain */
  for(const x of[-9,9]){F.turn(k,x+.5,7.5,[[2,2,1.3],[3,3,.9],[4,4,1.3],[5,5,1.3]],L);F.castorLean(k,x-.0,7,B)}
  bx(-9,0,-8,-8,5,-7,L);
  /* seat rail, leather, welt along its foot */
  k.box(-10,6,-8,11,10,9,S);
  k.box(-10,6,9,11,6,9,S3);
  /* thick seat cushion, piped, top at y=13 */
  F.cushion(k,-7,11,-4,8,13,9,S2,S3,'seat');
  /* back: deep, high, top rolled; inner face deep-buttoned */
  k.box(-7,11,-8,8,29,-5,S);
  k.box(-7,30,-8,8,30,-6,S2);
  F.buttonedV(k,'z',-4,-7,8,14,28,S,4);
  /* antimacassar on the back top */
  k.box(-4,24,-3,5,29,-3,A);
  k.box(-4,29,-4,5,29,-3,A);
  k.box(-4,23,-3,5,23,-3,F.dark(A,.12));
  /* wings at head height, rolled tops */
  bx(-10,14,-8,-8,28,-2,S);
  bx(-10,29,-8,-8,31,-4,S);
  bx(-10,29,-3,-8,29,-2,S2);
  bx(-10,31,-8,-8,31,-4,S2);
  /* low rolled arms with brass nailhead lines on their fronts */
  bx(-10,11,-1,-8,18,9,S);
  bx(-10,19,-1,-8,19,9,S2);
  for(const y of[12,14,16,18])for(const x of[-10,-9,-8]){k.put(x,y,9,B);k.put(m(x),y,9,B)}
  /* detail: rolled arm fronts, piped wing fronts, back piping, a stretcher */
  bx(-10,18,9,-8,18,9,B);
  k.box(-10,29,-8,-10,29,-4,S3);k.box(11,29,-8,11,29,-4,S3);
  bx(-10,20,-4,-10,28,-2,S3);
  k.box(-7,15,-4,8,15,-4,S3);
  k.box(-7,11,-5,8,11,-5,S3);
  k.box(-9,3,-8,10,3,-8,L);
  k.box(-7,10,9,8,10,9,F.dark(S,.15));
  for(let x=-6;x<=7;x+=2)k.put(x,10,9,B);
  /* a plain middle: the same chair in broad masses */
  const M=kit();
  M.box(-10,6,-8,11,10,9,S);M.box(-7,11,-4,8,13,9,S2,'seat');M.box(-7,11,-8,8,30,-5,S);
  for(const[a,b]of[[-10,-8],[9,11]]){M.box(a,14,-8,b,31,-4,S);M.box(a,11,-3,b,19,9,S)}
  for(const x of[-9,8]){M.box(x,0,7,x+1,5,8,L);M.box(x,0,-8,x+1,5,-7,L)}
  M.box(-4,24,-3,5,29,-3,A);
  return{V:k.V,unit:F.U,size:[1.265,1.84,1.035],mid:F.clipTo(M.V,k.V)}});
})(PROPS);
