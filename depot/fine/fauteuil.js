/* fauteuil: the gilt Louis XVI armchair, carved fine: oval medallion back in a gilt moulding with a ribbon cresting, padded arms on curved open supports, bowed carved seat rail, fluted tapering legs on toupie feet; old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('fauteuil',F.info('fauteuil'),o=>{const build=(k,pl)=>{const S=o.c||'#9fb3bf',S2=pl?S:F.lite(S,.12),G=C.gilt,GD=pl?G:F.dark(G,.3),GL=pl?G:F.lite(G,.22);
  const m=x=>1-x;                                   /* mirror about the centre line x=.5 */
  const both=(f)=>{f(1);f(-1)};
  const X=(x,s)=>s>0?x:m(x);
  const bx=(x0,y0,z0,x1,y1,z1,c,p)=>both(s=>{const a=X(x0,s),b=X(x1,s);k.box(Math.min(a,b),y0,z0,Math.max(a,b),y1,z1,c,p)});
  /* front legs: toupie foot, tapering fluted shaft, capital block */
  bx(-6,0,7,-6,1,7,GD);bx(-6,2,7,-5,5,8,G);                       /* foot and turned ankle */
  bx(-7,6,6,-5,13,8,G);                                           /* shaft, three cells square */
  if(!pl){bx(-6,6,8,-6,12,8,GD);bx(-5,6,7,-5,12,7,GD)}                    /* flute bands, front and side faces */
  bx(-7,13,6,-5,14,8,GL);                                         /* capital */
  /* rear legs, square, rising as stiles toward the medallion */
  for(const s of[1,-1]){const a=X(-6,s),b=X(-5,s),lo=Math.min(a,b);k.box(lo,0,-7,lo+1,1,-6,GD);k.box(lo,2,-7,lo+1,17,-6,G)}
  /* seat rail: carved, with a bowed front and a rosette at the centre */
  k.box(-7,15,-7,8,17,8,G);
  k.box(-4,15,9,5,17,9,G);k.box(-5,15,8,-5,17,8,G);k.box(6,15,8,6,17,8,G);
  if(!pl)k.box(-4,18,9,5,18,9,GD);                                       /* bead under the cushion edge */
  k.box(-1,15,9,2,17,9,GL);k.box(0,16,9,1,16,9,GD);               /* the carved centre */
  if(!pl)for(const x of[-6,-3,4,7])k.put(x,17,8,GL);                      /* guilloche beads on the rail face */
  /* seat cushion */
  F.cushion(k,-5,18,-5,6,19,7,S,pl?null:S2,'seat');
  /* arm supports: open, set back, curving back then forward */
  both(s=>{const x=X(-7,s),x2=X(-6,s),lo=Math.min(x,x2);
    k.box(lo,18,5,lo+1,20,6,G);k.box(lo,21,4,lo+1,23,5,G);k.box(lo,24,5,lo+1,26,6,G);k.box(lo,21,4,lo,23,5,GD)});
  /* arms: gilt rail, padded blue pad, front scroll */
  bx(-8,27,-5,-6,27,6,G);bx(-8,28,-4,-6,29,5,S);bx(-8,28,-4,-8,28,5,S2);
  bx(-8,27,6,-6,29,7,G);bx(-7,29,6,-6,29,6,GL);
  /* back stiles leaning in to the medallion */
  for(const s of[1,-1]){const f=(xa,ya,yb)=>{const a=X(xa,s),b=X(xa+1,s),lo=Math.min(a,b);k.box(lo,ya,-7,lo+1,yb,-6,G)};f(-5,18,20);f(-4,21,24)}
  /* the medallion back: a gilt oval frame, a padded field, a bead inside */
  const cx=.5,cy=32,rx=7.9,ry=10.4;
  for(let y=21;y<=43;y++)for(let x=-8;x<=9;x++){
    const e=Math.hypot((x-cx)/rx,(y-cy)/ry);
    const ei=Math.hypot((x-cx)/(rx-2),(y-cy)/(ry-2)),eb=Math.hypot((x-cx)/(rx-3),(y-cy)/(ry-3));
    if(e>1)continue;
    if(ei>1){k.box(x,y,-7,x,y,-5,y>cy+4&&e>.9?GL:G)}
    else{k.box(x,y,-7,x,y,-6,S);k.put(x,y,-5,eb>1?GD:S)}
  }
  /* a gilt cross-rail joining the medallion to the stiles and the seat */
  k.box(-1,18,-7,2,22,-6,G);
  /* ribbon cresting: knot, two loops, two tails */
  k.box(0,43,-7,1,45,-5,GL);
  k.box(-3,44,-7,-1,45,-5,G);k.box(2,44,-7,4,45,-5,G);
  k.box(-4,43,-7,-4,43,-5,G);k.box(5,43,-7,5,43,-5,G);
  };const k=kit(),M=kit();build(k,false);build(M,true);return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[1.1,2.6,1.1]}});
})(PROPS);
