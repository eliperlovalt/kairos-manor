/* pierGlass: a tall George III (Adam) giltwood pier glass: arched plate with one reflection band, slim gilt frame with a beaded inner edge, an urn crest with husk swags falling either side, a narrow apron with a patera; fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('pierGlass',F.info('pierGlass'),o=>{const k=kit(),G=C.gilt,D=C.gold,L=F.lite(C.gold,.22),S=F.dark(C.gilt,.3),GL='#bfd8e8',GB='#dcecf5';
  /* symmetric about the axis between cells -1 and 0: x mirrors to -1-x */
  const p=(x,y,z,c)=>{k.put(x,y,z,c);k.put(-1-x,y,z,c)};
  const R=y=>y<=38?11:y===39?10:y===40?9:y===41?7:y===42?5:y===43?3:y===44?1:-1;   /* outer edge of the frame, right half */
  const Pe=y=>R(y+2)-2;                                                            /* the plate's edge: the arch drawn in */
  const inPlate=(x,y)=>{const a=x>=0?x:-1-x;return y>=9&&y<=41&&a<=Pe(y)};
  const inFrame=(x,y)=>{const a=x>=0?x:-1-x;return y>=6&&y<=44&&a<=R(y)&&!inPlate(x,y)};
  for(let y=6;y<=44;y++)for(let x=0;x<=R(y);x++){
    if(inPlate(x,y)){p(x,y,0,GL);continue}
    p(x,y,0,G);p(x,y,1,G);
    const nb=[[1,0],[-1,0],[0,1],[0,-1]];
    let inner=false,outer=false;
    for(const[dx,dy]of nb){const X=x+dx,Y=y+dy;if(inPlate(X,Y))inner=true;if(!inFrame(X,Y)&&!inPlate(X,Y))outer=true}
    if(x===0&&y>=43)outer=false;
    if(inner)p(x,y,2,L);else if(outer)p(x,y,2,D)}
  /* the one lighter diagonal band across the glass */
  for(let y=9;y<=41;y++){const a=-8+Math.round((y-9)*.5);for(let x=a;x<=a+1;x++)if(inPlate(x,y))k.put(x,y,0,GB)}
  /* the urn crest: a pedestal, a bellied urn with a lip, a lid and a ball */
  const urn={45:3,46:2,47:3,48:3,49:2,50:1,51:2,52:1,53:0,54:0};
  for(const y in urn){const h=urn[y];for(let x=0;x<=h;x++){p(x,y,0,G);p(x,y,1,G);p(x,y,2,(+y===45||+y===51||+y===52)?D:(x>=h-0?L:G))}}
  p(0,55,1,L);p(0,55,2,L);k.put(0,55,0,D);k.put(-1,55,0,D);
  p(0,48,3,L);                                  /* the belly's highlight */
  p(3,48,0,G);                                              /* the urn's handle */
  /* the swags: a husk festoon falling from the urn either side, then a pendant of husks down each side of the frame */
  const sw=[[4,47],[4,46],[5,46],[5,45],[6,45],[7,44],[8,44],[9,44],[10,44],[11,44],[12,44],[13,44],[12,43],[13,43]];
  for(const[x,y]of sw){p(x,y,1,D);p(x,y,2,(x+y)%4<2?G:L)}
  for(let y=30;y<=42;y++){const w=y>=41?2:1;for(let x=14-w-0;x<=13;x++){const c=Math.floor(y/2)%2?G:L;p(x,y,1,D);p(x,y,2,c)}}
  p(13,29,2,D);p(13,28,2,L);
  /* the apron: a narrow shield under the frame, a small patera on it */
  const ah={5:8,4:7,3:6,2:4,1:2,0:0};
  for(const y in ah){for(let x=0;x<=ah[y];x++){p(x,y,0,G);p(x,y,1,G);if(x>=ah[y]-1||+y===5)p(x,y,2,D)}}
  k.box(-3,2,2,2,4,2,D);k.box(-2,2,3,1,4,3,L);
  return{V:k.V,unit:F.U,size:[1.725,3.22,.345],anchor:'wall'}});
})(PROPS);
