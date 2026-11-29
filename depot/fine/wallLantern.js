/* wallLantern: a black iron carriage lantern hung from a scrolled wall bracket: back plate, arm with diagonal brace, glazed box with corner posts, pyramid cap and ring finial; lean, fine grid, old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('wallLantern',F.info('wallLantern'),o=>{const I=C.iron,G='#bfd8e8',FL=C.flame;
  const build=(k,lite)=>{
  /* back plate on the wall */
  k.box(-4,lite?38:30,0,5,41,0,I);
  /* bracket: top arm, diagonal brace, foot on the plate */
  k.box(0,41,1,0,41,10,I);
  for(let i=0;i<=5;i++)if(!lite)k.put(0,35+i,1+i,I);
  if(!lite)k.box(0,35,1,0,35,3,I);
  /* lantern: z 7..13, x -3..3 */
  k.box(-3,28,7,3,28,13,I);
  k.put(0,27,10,I);k.put(0,26,10,I);
  if(lite){k.box(-2,29,8,2,35,12,G);k.box(-3,36,7,3,36,13,I)}else{
  /* four glazed faces */
  k.box(-2,29,13,2,35,13,G);k.box(-2,29,7,2,35,7,G);
  k.box(-3,29,8,-3,35,12,G);k.box(3,29,8,3,35,12,G);
  /* corner posts and top frame */
  for(const x of[-3,3])for(const z of[7,13])k.box(x,29,z,x,36,z,I);
  k.box(-3,36,7,3,36,7,I);k.box(-3,36,13,3,36,13,I);k.box(-3,36,7,-3,36,13,I);k.box(3,36,7,3,36,13,I)}
  /* pyramid cap and ring finial */
  k.box(-2,37,8,2,37,12,I);if(lite)k.box(0,38,10,0,39,10,I);else{k.box(-1,38,9,1,38,11,I);k.put(0,39,10,I)}if(!lite)k.put(0,40,10,I);
  /* light */
  k.box(0,30,10,0,31,10,FL,'flame')};
  const k=kit(),M=kit();build(k,false);build(M,true);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,size:[0.575,2.415,1.495],anchor:'wall'}});
})(PROPS);
