/* bookcase: a Georgian walnut library bookcase, open shelves: plinth, fluted pilasters, dentil cornice, lipped shelves, books in one-colour runs with gilt bands, a leaning book, a flat one, gaps */
(function(P){const{def,kit,colors:C,fk:F,rng}=P;const lite=F.lite,dark=F.dark;
def('bookcase',F.info('bookcase'),o=>{const k=kit(),w=o.w||12,h=o.h||40,r=rng(o.seed||11),W=o.wood||C.wal,WL=lite(W,.22),WD=dark(W,.3),BK=P.books;
  const xa=-(2*w+2),xb=2*w+3,T=2*h+5;               // cornice/plinth extremes, top row
  const ca=xa+1,cb=xb-1;                              // carcass sides x
  /* plinth: a dark base, a stepped moulding */
  k.box(ca,0,-5,cb,4,6,WD);
  k.box(xa,5,-6,xb,5,7,W);k.box(xa,6,-6,xb,6,7,WL);
  /* carcass: two sides, a back, a top rail */
  k.box(ca,7,-5,ca+1,T-9,5,W);k.box(cb-1,7,-5,cb,T-9,5,W);
  k.box(ca+2,7,-5,cb-2,T-9,-5,WD);
  /* shelves: n compartments, each board with a lighter front lip */
  const n=Math.max(3,Math.min(5,Math.round((T-16)/14))),yb=[];
  for(let i=0;i<=n;i++)yb.push(7+Math.round(i*(T-9-7)/n));
  for(let i=0;i<=n;i++){k.box(ca+2,yb[i],-4,cb-2,yb[i],5,W);k.box(ca+2,yb[i],6,cb-2,yb[i],6,WL)}
  /* books: runs of one colour and one height */
  const L=ca+4,R=cb-4;let prev=-1;
  for(let i=0;i<n;i++){const s=yb[i],clear=yb[i+1]-s-1;let x=L;
    while(x<=R){
      if(r()<.14){const g=4;                          // a gap, sometimes with a leaning or a flat book
        const t=r();
        if(t<.45&&x+g<=R){const hl=Math.max(5,clear-3-Math.floor(r()*2)),c=BK[Math.floor(r()*BK.length)];
          for(let j=0;j<hl;j++){const sh=Math.floor(j*3/hl);k.box(x+sh,s+1+j,-3,x+sh+1,s+1+j,2,c)}}
        else if(t<.8&&x+g<=R){const c=BK[Math.floor(r()*BK.length)];k.box(x,s+1,-3,x+3,s+2,2,c);k.box(x,s+2,3,x+3,s+2,3,'#e7dcc0')}
        x+=g;continue}
      const nb=3+Math.floor(r()*4),bw=3,wid=nb*bw,x2=Math.min(R,x+wid-1);
      let ci;do{ci=Math.floor(r()*BK.length)}while(ci===prev);prev=ci;const c=BK[ci];
      const hh=Math.max(5,Math.round((clear-1)*(.62+.38*r()))),zf=r()<.2?2:3;
      k.box(x,s+1,-3,x2,s+hh,zf,c);
      for(let b=bw-1;x+b<=x2;b+=bw)k.box(x+b,s+1,zf,x+b,s+hh,zf,dark(c,.4));      // the dark gap between spines
      if(r()<.55&&hh>=8){k.box(x,s+hh-2,zf,x2,s+hh-2,zf,C.gilt);k.box(x,s+3,zf,x2,s+3,zf,C.gilt)}
      if(r()<.12&&hh<=clear-3)k.box(x,s+hh+1,-3,x2-1,s+hh+2,2,BK[(ci+3)%BK.length]);   // a flat book on top
      x=x2+1}}
  /* pilasters: fluted in a second tone, a base and a capital */
  for(const px of[ca,cb-3]){
    k.box(px,7,5,px+3,T-9,5,W);k.box(px,9,6,px+3,T-11,6,W);
    k.box(px+1,9,6,px+2,T-11,6,WD);
    k.box(px,7,6,px+3,8,6,WL);k.box(px,T-10,6,px+3,T-9,6,WL)}
  /* the frieze, the dentils, the cornice */
  k.box(ca,T-8,-5,cb,T-6,6,W);k.box(ca+4,T-8,6,cb-4,T-6,6,WD);
  k.box(xa,T-5,-6,xb,T-5,6,WL);
  for(let x=xa;x<=xb;x+=3)k.box(x,T-5,7,Math.min(xb,x+1),T-5,7,W);
  k.box(xa,T-4,-6,xb,T-3,7,W);
  k.box(xa,T-2,-6,xb,T-2,7,WL);
  k.box(xa,T-1,-6,xb,T,7,W);
  return{V:k.V,unit:F.U,size:[(2*w+1)/8.7,(h+3)/8.7,.7],tex:{face:'front',name:'spines'}}});
})(PROPS);
