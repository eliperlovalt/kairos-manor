/* suitArmor: a 16th-century full harness standing on a moulded oak plinth, close helmet with crimson plume, pauldrons, couters, tassets, poleyns, sabatons, a halberd in the right fist; carved on the fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('suitArmor',F.info('suitArmor'),o=>{const draw=(k,S,L,D,plain)=>{const OAK='#6b4226',WAL='#4a3020',BLK='#1a1410',CR='#7a1f2a';
  /* plinth: stepped base, die, moulded cap */
  k.box(-10,0,-6,11,1,7,WAL);k.box(-9,2,-5,10,2,6,OAK);k.box(-8,3,-4,9,4,5,OAK);
  F.moulding(k,-8,9,-4,5,3,[[0,1,F.dark(OAK,.15)]]);
  k.box(-9,5,-5,10,5,6,WAL);
  for(let x=-8;x<=9;x+=1){k.put(x,4,6,F.lite(OAK,.12));}
  /* legs: x -5..-1 and 2..6 */
  for(const[a,b]of[[-5,-1],[2,6]]){
    k.box(a,6,-3,b,8,7,S);k.box(a,9,-3,b,9,7,D);              /* sabaton, toe pointed forward */
    k.box(a+1,9,6,b-1,9,7,L);
    k.box(a,9,-2,b,20,3,S);k.box(a+1,9,3,b-1,20,3,L);          /* greave with front ridge */
    k.box(a,21,-3,b,23,4,L);k.box(a+1,22,5,b-1,23,5,L);       /* poleyn with wing */
    k.box(a,24,-3,b,34,4,S);k.box(a+1,24,4,b-1,34,4,L);        /* cuisse */
  }
  /* fauld, tassets */
  k.box(-6,35,-4,7,38,5,S);k.box(-6,38,-4,7,38,5,L);
  for(const[a,b]of[[-6,-2],[3,7]]){k.box(a,29,4,b,37,5,S);k.box(a,29,5,b,29,5,L);k.box(a,33,5,b,33,5,L)}
  /* torso, breastplate with central ridge */
  k.box(-5,39,-3,6,52,4,S);k.box(-4,41,5,5,51,5,S);k.box(0,42,6,1,50,6,L);
  k.box(-4,41,5,5,41,5,L);k.box(-5,52,-3,6,52,4,L);
  k.box(-5,39,-4,6,51,-4,S);                                  /* backplate */
  /* gorget */
  k.box(-3,53,-3,4,55,4,L);k.box(-3,53,5,4,53,5,S);
  /* pauldrons, three lames each */
  for(const[a,b]of[[-10,-6],[7,11]]){k.box(a,52,-3,b,54,4,S);k.box(a+1,55,-2,b-1,55,3,L);k.box(a,50,-2,b,51,3,S);k.box(a,49,-2,b,49,3,L)}
  /* arms with couters and gauntlets */
  for(const[a,b]of[[-10,-8],[9,11]]){
    k.box(a,40,-1,b,48,2,S);k.box(a-0,37,-2,b,39,3,L);k.box(a,31,-1,b,36,2,S);
    k.box(a,26,-2,b,30,3,D);k.box(a,26,3,b,26,3,S)}
  /* right fist closed round the halberd */
  k.box(9,32,-1,11,36,4,D);
  /* halberd: oak pole, steel axe blade and spike */
  k.box(10,6,3,11,64,4,OAK);k.box(10,6,3,11,6,4,WAL);
  k.box(10,36,3,11,37,4,WAL);k.box(10,58,3,11,59,4,D);
  k.box(7,59,3,9,64,4,S);k.box(6,60,3,6,63,4,L);k.box(7,59,3,9,59,4,L);k.box(7,64,3,9,64,4,L);k.box(10,65,3,11,67,4,L);
  /* close helmet */
  k.box(-3,56,-3,4,63,4,S);k.box(-2,64,-2,3,64,3,S);k.box(0,64,-3,1,64,4,L);
  k.box(-2,57,5,3,62,5,S);k.box(-2,59,5,3,60,5,BLK);k.box(-1,56,5,2,57,5,D);  /* visor, sight slit, breaths */
  k.box(-3,62,5,4,62,5,L);k.box(-3,56,-3,-3,56,4,L);
  /* plume */
  k.box(0,65,-3,1,67,3,CR);k.box(0,58,-5,1,66,-4,CR);
};
  const k=kit(),S='#b8bcc4';draw(k,S,F.lite(S,.4),'#7d8287');
  const M=kit();draw(M,S,S,S,1);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[1.2,3.9,0.8]}});
})(PROPS);
