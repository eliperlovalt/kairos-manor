/* commode: a George III serpentine mahogany commode: the front bows out in the middle and at the ends and in at the quarters, a white marble top with a grey vein and a moulded edge, three long graduated drawers with gilt handles and escutcheons, canted corners with a gilt mount, a shaped apron on splayed bracket feet, and a bracket clock on top */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('commode',F.info('commode'),o=>{const k=kit(),W=o.wood||C.wal,M=C.mah,G=C.gilt,ML=lite(M,.12),WL=lite(W,.2),MB=C.marble,CR=C.white;
  const f=x=>8+Math.round(1.5*Math.cos(2*Math.PI*(x-.5)/33));   /* the serpentine: out in the middle and at the ends, in at the quarters */
  /* the carcase and the three graduated drawers */
  for(let x=-15;x<=16;x++){const z=f(x);
    k.box(x,4,-6,x,21,z-1,W);
    const end=x<=-14||x>=15;
    for(const[a,b]of[[6,10],[11,15],[16,20]])for(let y=a;y<=b;y++){const edge=y===a||y===b||x===-14||x===15;k.put(x,y,z,end?W:edge?ML:M,end?'b':'door')}
    k.put(x,5,z,WL);                                   /* the lower bead */
    k.put(x,21,z,WL);                                  /* the top bead */
  }
  /* gilt handles and escutcheons on each drawer */
  for(const ym of[8,13,18]){
    for(const x of[-9,-8,-7,10,11,12])k.put(x,ym,f(x)+1,G);       /* a pair of bar handles */
    k.put(0,ym+1,f(0)+1,G);k.put(1,ym+1,f(1)+1,G);k.put(0,ym,f(0)+1,G);k.put(1,ym,f(1)+1,G);   /* the escutcheon */
  }
  /* the canted corners: a gilt mount down each */
  for(const x of[-15,16]){k.box(x,10,f(x),x,17,f(x)+1,G)}
  /* the shaped apron: a deeper drop in the middle and at the ends, curving up between */
  for(let x=-14;x<=15;x++){const d=Math.abs((x-.5)%11)<2.5?0:1;k.put(x,3,f(x)-1,W);if(!d)k.put(x,2,f(x)-1,W)}
  k.box(-3,2,f(0)-1,4,3,f(0)-1,W);
  /* short splayed bracket feet */
  for(const sx of[-1,1]){const xa=sx<0?-15:15;
    for(const[z0,z1]of[[-6,-4],[6,8]]){k.box(xa,0,z0,xa+1,3,z1,W);k.box(xa+(sx<0?-1:1),0,z0,xa+(sx<0?-1:1),1,z1,W)}}
  /* the marble top: a thick slab with a moulded edge following the serpentine */
  for(let x=-16;x<=17;x++){const z=f(Math.max(-15,Math.min(16,x)))+1;
    k.box(x,22,-6,x,23,z,MB);k.put(x,22,z,'#d0cbc0');}
  for(let z=-6;z<=9;z++){k.put(-16,22,z,'#d0cbc0');k.put(17,22,z,'#d0cbc0')}
  for(let i=0;i<9;i++)k.put(-6+i*2,23,-2+i,'#8d8a86');          /* one grey vein */
  /* on top: a bracket clock */
  k.box(-4,24,-1,5,24,4,G);
  k.box(-3,25,0,4,33,3,M);
  F.disc(k,.5,29,4,3.2,CR,'face');
  for(let y=29;y<=31;y++)k.put(0,y,4,'#222222','face');k.put(1,29,4,'#222222','face');k.put(2,29,4,'#222222','face');
  k.box(-2,34,0,3,34,3,M);k.box(-1,35,1,2,35,2,G);
  return{V:k.V,unit:F.U,size:[2,2,1]}});
})(PROPS);
