/* chandelier: a George III cut-glass and gilt chandelier: canopy cup and rod, a stem of stacked glass balusters and bowls, a crown of glass spires, a ring of S-scrolled gilt arms each with drip pan, candle, flame and glass drops, drop swags between the pans, and a cut-glass ball at the foot; honours o.r; carved on the fine grid, old box and anchor kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('chandelier',F.info('chandelier'),o=>{const R=o.r||9,G='#c9a227',D='#9c7a1c',GL='#bfd8e8',GL2='#e3f0f7',CA='#f4f1ea';
  const RF=Math.max(7,R*2-.5),N=R>=7?8:6,TAU=Math.PI*2;
  const build=(k,lite)=>{
  /* canopy cup and rod */
  F.turn(k,.5,.5,[[61,61,3.2,G],[60,60,2.2,D],[59,59,1.4,G]]);
  F.rod(k,.5,.5,50,57,G,D,1,4);
  /* the stem: gilt collars, glass balusters and bowls, from the rod down to the foot ball */
  F.turn(k,.5,.5,[[48,49,2,G],[44,47,1.4,GL],[42,43,3.2,GL2],[40,41,2.4,GL],
    [38,39,1.5,G],[34,37,2.4,GL],[32,33,2.8,G],[27,31,1.4,GL],
    [25,26,3,GL2],[22,24,2,GL],[20,21,2.2,G],[17,19,1.4,GL]]);
  F.ball(k,.5,12.5,.5,3,(x,y,z)=>y>=14?GL2:GL);k.put(0,10,0,G);
  /* the crown: a gilt hoop and a ring of glass spires rising round the upper stem */
  const cr=Math.max(5,Math.round(RF*.38));
  if(!lite)F.hoop(k,.5,40,.5,cr,G,2,1);
  for(let a=0;a<6;a++){const t=a/6*TAU+.3,x=Math.round(Math.cos(t)*cr),z=Math.round(Math.sin(t)*cr);
    k.box(x,41,z,x,lite?45:44,z,GL);
    }
  /* the arms: each an S from the stem, dipping and rising to its pan, then candle and flame */
  const tips=[];
  for(let a=0;a<N;a++){const t=a/N*TAU,c=Math.cos(t),s=Math.sin(t);
    let px=-99,pz=-99,py=-99;
    const steps=RF*2;
    for(let i=0;i<=steps;i++){const u=i/steps,r=4+(RF-4)*u,y=Math.round(33-14*u+9*u*u*u),x=Math.round(c*r+.5*u),z=Math.round(s*r+.5*u);
      if(x!==px||z!==pz||y!==py){k.put(x,y,z,G);if(!lite&&i%99===3)k.put(x,y-1,z,D);if(0)k.box(x,Math.min(y,py),z,x,Math.max(y,py),z,G);px=x;pz=z;py=y}}
    const tx=Math.round(c*RF+.5),tz=Math.round(s*RF+.5);tips.push([tx,tz]);
    k.box(tx-1,28,tz-1,tx+1,28,tz+1,lite?G:D);F.lamp(k,tx,28,tz,{pan:false,candle:CA,h:5,drop:lite?null:GL});
    }
  /* swags of glass drops between the pans, dipping in the middle */
  if(!lite)for(let a=0;a<N;a++){const A=tips[a],B=tips[(a+1)%N],L=Math.max(Math.abs(A[0]-B[0]),Math.abs(A[1]-B[1])),sag=3+Math.round(RF/7);
    for(let i=3;i<=L-3;i+=4){const u=i/L,x=Math.round(A[0]+(B[0]-A[0])*u),z=Math.round(A[1]+(B[1]-A[1])*u),y=27-Math.round(Math.sin(u*Math.PI)*sag);
      k.put(x,y,z,i%4===0?GL2:GL)}}
  };
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[2.2,3.6,2.2],anchor:'top'}});
})(PROPS);
