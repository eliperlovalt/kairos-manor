/* tapestry: a 17th-century Flemish verdure hunt, now a woven hanging: broad leaf-and-fruit border with corner blocks, the hunt in large flat shapes, an oak rod with finials, the cloth drooping away from the wall */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('tapestry',F.info('tapestry'),o=>{const build=(k,full)=>{
  const X0=-29,X1=29,Y0=40,Y1=83,G1='#7a8a4a',G2='#5a6b33',G3='#4a5a2a',BR='#5a3a22',BR2='#4a3020',SK='#9fb3bf',CR='#7a1f2a',GO='#d4af37';
  const zf=y=>y>=70?0:y>=55?1:2;   /* the drape: the lower cloth hangs further out */
  const f=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)k.box(x0,y,zf(y),x1,y,zf(y),c,'face')};
  /* the border: long bands */
  f(X0,Y0,X1,Y1,BR2);
  f(X0+1,Y0+1,X1-1,Y1-1,GO);
  f(X0+2,Y0+2,X1-2,Y1-2,G3);
  f(X0+4,Y0+4,X1-4,Y1-4,G2);   /* lighter leaf band inside */
  f(X0+6,Y0+6,X1-6,Y1-6,GO);
  /* fruit and flowers along the border, in pairs (few, large) */
  if(full){  for(const x of[-20,-8,8,20])for(const y of[Y0+3,Y1-3]){f(x,y,x+1,y,CR);}}
  if(full){  for(const y of[50,62,74])for(const x of[X0+3,X1-3]){f(x,y,x,y+1,CR)}}
  if(full){  for(let x=X0+8;x<=X1-8;x+=6)for(const y of[Y0+4,Y1-4]){f(x,y,x+2,y+1,G1)}
  for(let y=Y0+8;y<=Y1-8;y+=6)for(const x of[X0+4,X1-5]){f(x,y,x+1,y+2,G1)}
  for(let x=X0+10;x<=X1-10;x+=12)for(const y of[Y0+4,Y1-4]){f(x+3,y,x+4,y+1,'#c9a227')}}
  /* corner blocks */
  for(const[cx,cy]of[[X0,Y0],[X1-7,Y0],[X0,Y1-7],[X1-7,Y1-7]]){f(cx,cy,cx+7,cy+7,GO);f(cx+1,cy+1,cx+6,cy+6,CR);f(cx+3,cy+3,cx+4,cy+4,GO)}
  /* the scene */
  const sx0=X0+7,sx1=X1-7,sy0=Y0+7,sy1=Y1-7;
  f(sx0,sy0,sx1,sy1,G1);
  f(sx0,63,sx1,sy1,SK);
  f(sx0,56,sx1,62,G2);              /* far hills */
  f(-4,56,3,60,'#6f7f6a');          /* the far house in the park */
  f(-5,60,4,60,'#8a4a3a');f(-2,61,1,62,'#8a4a3a');f(-2,57,-1,58,SK);f(1,57,2,58,SK);
  f(sx0,56,sx1,56,G3);
  f(sx0,sy0,sx1,sy0+2,G2);          /* foreground grass shade */
  const tree=(x,w)=>{f(x,sy0+3,x+1,70,BR);f(x-w,64,x+w+1,73,G3);f(x-w+1,69,x+w,76,G2);f(x-w+2,72,x+w-1,sy1,'#6b7a3a')};
  tree(sx0+4,4);tree(sx1-6,4);tree(sx0+16,3);
  /* the stag at bay: body, legs, neck, head, antlers */
  f(-6,52,3,57,'#a8703f');f(-6,52,-5,57,'#8a5a30');f(-6,47,-5,51,BR);f(-3,47,-2,51,BR);f(1,47,2,51,BR);f(4,47,5,51,BR);
  f(3,57,5,63,'#a8703f');f(5,62,8,64,'#a8703f');f(4,65,5,66,'#d8c9a0');f(2,65,3,68,BR2);f(6,65,7,69,BR2);f(1,69,8,69,BR2);f(3,67,3,67,BR2);f(8,67,8,67,BR2);
  /* hounds */
  if(full){  for(const x of[-16,-11]){f(x,50,x+4,52,'#d8c9a0');f(x+3,52,x+5,54,'#d8c9a0');f(x,47,x,49,BR);f(x+4,47,x+4,49,BR)}}
  f(12,48,16,50,BR);f(15,50,17,52,BR);f(12,46,12,47,BR2);f(16,46,16,47,BR2);
  /* the riders on horses, cloaked in crimson */
  for(const x of[-19,13]){f(x,53,x+8,58,x<0?'#d8d0b8':BR);f(x+1,47,x+1,52,BR2);f(x+7,47,x+7,52,BR2);f(x+7,58,x+9,61,x<0?'#d8d0b8':BR);f(x+3,59,x+5,64,CR);f(x+3,65,x+5,66,'#a8703f');f(x+2,67,x+6,67,BR2)}
  /* the rod: carved oak, finials at the ends */
  for(const y of[85,86])k.box(-28,y,1,28,y,2,y===85?C.oak:C.oakL);
  k.box(-28,84,1,28,84,1,C.oak);
  for(const s of[-1,1]){const cx=s*29.5;F.turn(k,cx,1.5,[[84,84,1.5,C.giltD],[85,86,2,C.gilt],[87,87,1.2,C.gilt]]);k.put(s>0?30:-30,85,1,C.gilt);k.put(s>0?30:-30,86,2,C.gilt)}
  /* rings hanging the cloth */
  for(const x of[-24,-8,8,24])k.put(x,84,1,C.brass);
  };const k=kit(),k2=kit();build(k,true);build(k2,false);return{V:k.V,mid:F.clipTo(k2.V,k.V),unit:F.U,size:[3.563,5.057,.2],anchor:'wall'}});
})(PROPS);
