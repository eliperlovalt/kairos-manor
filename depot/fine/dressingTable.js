/* dressingTable: a Sheraton mahogany kneehole dressing table: two pedestals of small drawers with brass handles round a kneehole and frieze drawer, bracket feet, a moulded top with a lighter edge, and a swing toilet mirror (oval glass with a reflection band) between two turned uprights on a box base of three tiny drawers, a scent bottle and a brush on the top */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('dressingTable',F.info('dressingTable'),o=>{const k=kit(),W=o.wood||o.c||'#5a2418',WL=lite(W,.22),WD=dark(W,.35),G='#c9a227',GL='#bfd8e8';
  /* the top: a lighter edge round a thick board, a bead beneath */
  k.box(-16,17,-8,17,17,9,W);k.box(-16,18,-8,17,18,9,W);
  F.moulding(k,-16,17,-8,9,18,[[0,0,WL]]);
  F.moulding(k,-15,16,-7,8,16,[[0,0,WL]]);
  /* the carcase: two pedestals, a back, a frieze over the kneehole, a plinth */
  for(const[a,b]of[[-15,-6],[7,16]]){
    k.box(a,3,-7,b,15,7,W);
    k.box(a,2,-7,b,2,8,WL);                       /* plinth moulding */
    F.moulding(k,a,b,-7,8,15,[[0,0,WL]]);
    /* four drawers, graded, brass handles */
    F.drawer(k,'z',8,a+1,b-1,3,5,W,WL,G);F.drawer(k,'z',8,a+1,b-1,6,8,W,WL,G);
    F.drawer(k,'z',8,a+1,b-1,9,11,W,WL,G);F.drawer(k,'z',8,a+1,b-1,12,14,W,WL,G);
    /* a panel on the flank */
    const fx=a<0?a-1:b+1;k.box(fx,3,-6,fx,14,7,W);F.panel(k,'x',fx,-4,5,5,13,WD,WL);
    /* bracket feet */
    for(const z of[-7,7])for(const x of[a,b-1])k.box(x,0,z,x+1,1,z+1,W);
    for(const x of[a,b-1]){k.put(x,1,8,W);k.put(x+1,1,8,W)}
  }
  k.box(-5,2,-7,6,15,-6,WD);                       /* the back of the kneehole */
  k.box(-5,14,-6,6,16,7,W);F.drawer(k,'z',8,-4,5,14,16,W,WL,G);k.box(-5,14,7,6,16,8,W);
  k.box(-5,2,-5,-5,13,7,W);k.box(6,2,-5,6,13,7,W);   /* the kneehole's cheeks */
  k.box(-4,13,6,5,13,8,WL);                         /* the arched-rail bead above the opening */
  /* the toilet mirror: a box base of three drawers */
  k.box(-12,19,-4,13,22,4,W);F.moulding(k,-12,13,-4,4,19,[[0,0,WL],[3,0,WL]]);
  for(const[a,b]of[[-11,-5],[-3,4],[6,12]])F.drawer(k,'z',5,a,b,20,21,W,WL,G);
  k.box(-12,19,5,13,19,5,W);
  /* two turned uprights, urn finials */
  for(const cx of[-10.5,11.5]){F.turn(k,cx,.5,[[23,24,1.9,WL],[25,26,1.2],[27,34,1,W],[35,35,1.3,WL],[36,40,1,W]],W);F.finial(k,cx,41,.5,G,WL)}
  /* the oval glass: a frame in the lighter tone, the glass inside with one pale reflection band */
  const cy=32.5,rx=8.6,ry=9.6;
  for(let x=-9;x<=10;x++)for(let y=22;y<=43;y++){const d=Math.hypot((x-.5)/rx,(y-cy)/ry);if(d>1.02)continue;
    if(d>.82){k.put(x,y,0,WL);k.put(x,y,1,WL)}
    else{const band=(x-.5)+(y-cy)>=-3.5&&(x-.5)+(y-cy)<=-1.5&&d<.8;k.put(x,y,0,W);k.put(x,y,1,band?'#e8f3fa':GL)}}
  for(const x of[-10,11])k.put(x,32,1,G);           /* the pivot screws */
  /* on the table: a scent bottle and a brush */
  F.turn(k,14.5,5.5,[[19,19,1.5,'#7fb0c8'],[20,21,1.3,'#7fb0c8'],[22,22,.7,G]],GL);
  k.box(-15,19,4,-14,19,8,WL);k.box(-15,20,4,-14,20,6,'#efe8d6');
  return{V:k.V,unit:F.U,size:[1.955,2.53,1.035]}});
})(PROPS);
