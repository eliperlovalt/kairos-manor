/* settee: the gilt Louis XVI settee, the fauteuil's companion, carved fine: long gilt-moulded back in three silk panels rising to a ribbon-tied centre crest, padded arms on open curved supports, bowed carved front rail, six fluted tapering legs (three front, three rear) on toupie feet, piped squab seat; old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('settee',F.info('settee'),o=>{const build=(k,pl)=>{const S=o.c||'#9fb3bf',S2=pl?S:F.lite(S,.12),G=C.gilt,GD=pl?G:F.dark(G,.3),GL=pl?G:F.lite(G,.22);
  const X=(x,s)=>s>0?x:1-x;
  const bx=(x0,y0,z0,x1,y1,z1,c,p)=>{for(const s of[1,-1]){const a=X(x0,s),b=X(x1,s);k.box(Math.min(a,b),y0,z0,Math.max(a,b),y1,z1,c,p)}};
  /* front corner legs: toupie foot, turned ankle, tapering fluted shaft */
  bx(-21,0,7,-21,0,7,GD);bx(-21,1,7,-20,4,8,G);bx(-22,5,6,-20,9,8,G);
  if(!pl){bx(-21,5,8,-21,9,8,GD);bx(-20,5,7,-20,9,7,GD)}
  /* centre front leg and the three rear legs, plainer */
  k.box(0,0,7,0,0,7,GD);k.box(1,0,8,1,0,8,GD);k.box(0,1,7,1,4,8,G);k.box(-1,5,6,2,9,8,G);
  if(!pl){k.box(0,5,8,0,9,8,GD);k.box(1,5,7,1,9,7,GD)}
  bx(-22,0,-8,-22,0,-8,GD);bx(-22,1,-8,-21,9,-7,G);
  k.box(0,0,-8,1,0,-7,GD);k.box(0,1,-8,1,9,-7,G);
  /* seat rail: a bowed front, carved centre */
  k.box(-21,10,-8,22,14,8,G);
  k.box(-15,10,9,16,14,9,G);k.box(-16,10,8,-16,14,8,G);k.box(17,10,8,17,14,8,G);
  bx(-22,10,6,-20,11,8,GL);                                   /* capital blocks */
  if(!pl){k.box(-15,14,9,16,14,9,GD);k.box(-14,10,9,15,10,9,GD);   /* beads above and below the rail */
    k.box(-3,11,9,4,13,9,GL);k.box(0,12,9,1,12,9,GD);k.box(-2,11,10,3,13,10,GL);k.box(0,12,10,1,12,10,GD);  /* the carved centre */
    for(const x of[-12,-9,-6,7,10,13])k.put(x,12,9,GL)}
  /* squab seat cushion, piped */
  F.cushion(k,-19,15,-5,20,17,8,S,pl?null:S2,'seat');
  if(!pl)k.box(-19,15,9,20,15,9,GD);
  /* arm supports: open, set back, curving back then forward */
  bx(-22,15,5,-21,19,6,G);bx(-22,20,4,-21,23,5,G);bx(-22,24,5,-21,25,6,G);
  if(!pl)bx(-22,20,4,-22,23,4,GD);
  /* arms: gilt rail, padded pad, scrolled front */
  bx(-22,26,-6,-20,26,6,G);bx(-22,27,-5,-20,28,5,S);
  if(!pl)bx(-22,28,-5,-22,28,5,S2);
  bx(-22,26,6,-20,28,7,G);bx(-21,28,7,-20,28,7,GL);
  /* back: stiles, top rail rising to the centre, bottom rail, two mullions, three silk panels */
  const top=x=>{const d=(x-.5)/22;return 31+Math.round(2.5*(1-d*d))};
  for(let x=-22;x<=23;x++){const t=top(x);
    k.box(x,t-1,-8,x,t,-6,t>=33&&!pl&&x>=-2&&x<=3?GL:G);
    if(!pl&&x>-22&&x<23)k.put(x,t,-5,GD);}
  bx(-22,16,-8,-21,top(-22)-2,-6,G);
  k.box(-20,18,-8,21,19,-6,G);
  bx(-9,20,-8,-8,top(-9)-2,-6,G);bx(-6,20,-8,-6,top(-6)-2,-6,pl?G:GD);
  for(let x=-20;x<=21;x++){const t=top(x)-2;if((x>=-8&&x<=-7)||(x>=8&&x<=9))continue;
    for(let y=20;y<=t;y++){const edge=y===20||y===t;k.box(x,y,-7,x,y,-6,S);if(!pl&&!edge&&x!==-20&&x!==21)k.put(x,y,-5,S2)}}
  if(!pl){for(const bxs of[[-19,-10],[-5,6],[10,20]])for(let x=bxs[0];x<=bxs[1];x++){k.put(x,20,-5,GD)}}
  /* ribbon cresting: knot, two loops, two tails */
  k.box(0,34,-8,1,36,-6,GL);k.box(0,37,-8,1,37,-7,G);
  k.box(-3,35,-8,-1,36,-6,G);k.box(2,35,-8,4,36,-6,G);
  k.box(-4,34,-8,-4,34,-6,G);k.box(5,34,-8,5,34,-6,G);
  if(!pl){k.box(-2,34,-8,-1,34,-6,GD);k.box(2,34,-8,3,34,-6,GD)}
  /* rear centre leg joins the back through a stretcher-free rail only */
  };const k=kit(),M=kit();build(k,false);build(M,true);return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[2.6,2.2,1]}});
})(PROPS);
