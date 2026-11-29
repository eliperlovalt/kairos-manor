/* bed4, the State Bed: carved on the fine grid in batch 1b (MOVEABLES, 28 Nov), the closed canopy as His Grace saw it; its middle tier from the broad-fold carving beside it */
(function(P){const{def,kit,colors:C,fk:F}=P;const BU=F.U,BI=F.info,lite=F.lite,dark=F.dark,dsk=F.disc,turn=F.turn,flute=F.flute;
/* the State Bed in broad folds, one colour a fold, the quilting in long bands, nothing carved where the hangings hide it: the lighter carving, from which the State Bed's middle tier is made */
def('bed4__broad',Object.assign(BI('bed4'),{label:'The State Bed, broad folds'}),o=>{const k=kit(),W=o.c||C.damask,M=o.wood||C.mah,ML=C.mahL,G=C.gilt,AU=C.gold,LI=C.linen,WH=C.white;
  for(const[x,z]of[[-19,-33],[20,-33],[-19,34],[20,34]]){turn(k,x,z,[[0,9,1.5,M],[10,11,1.9,ML],[12,15,1.2,M],[16,21,1.7,M],[22,23,1.2,ML]],M);flute(k,x,z,24,57,1.2,M,ML);turn(k,x,z,[[58,58,1.5,G],[59,60,1.1,AU],[61,62,1.5,G],[63,63,.6,AU]])}
  k.box(-18,4,-33,19,9,-33,M);k.box(-18,4,34,19,9,34,M);k.box(-19,4,-32,-19,9,33,M);k.box(20,4,-32,20,9,33,M);for(const z of[-33,34])for(let x=-16;x<=17;x+=6)k.box(x,5,z,x+3,8,z,ML);   /* rails with sunk panels */
  k.box(-18,10,-32,19,15,33,LI,'seat');k.box(-18,16,-32,19,16,22,W,'seat');for(let x=-18;x<=19;x++)for(let z=-28;z<=22;z+=10)k.put(x,16,z,dark(W,.2),'seat');for(let z=-32;z<=22;z++)for(const x of[-14,15])k.put(x,16,z,dark(W,.2),'seat');   /* the quilted coverlet, in long stitched bands (8,000 near, VOXEL III 28 Nov) */
  k.box(-18,16,23,19,17,25,WH);k.box(-18,15,-32,19,15,-32,AU);   /* the sheet turned down; a gold edge */
  for(let x=-17;x<=18;x++)for(let z=28;z<=32;z++){const d=Math.hypot(z-30,0);k.put(x,16,z,WH);k.put(x,17,z,WH);if(d<2)k.put(x,18,z,WH)}for(const x0 of[-14,3])for(let x=x0;x<=x0+11;x++)for(let z=24;z<=27;z++){k.put(x,17,z,'#f4efe2');k.put(x,18,z,x===x0||x===x0+11?'#e2dccb':'#f4efe2')}   /* bolster, pillows */
  for(let x=-17;x<=18;x++)for(let y=10;y<=41;y++){const ar=y>36&&Math.abs(x-.5)>Math.sqrt(Math.max(0,1-((y-36)/6)**2))*18;if(ar)continue;const pan=y>14&&y<35&&Math.abs(x-.5)<15;k.put(x,y,34,pan?ML:M)}
  for(let y=19;y<=31;y++)for(let x=-5;x<=6;x++){const dx=(x-.5)/6,dy=(y-25)/6;const q=dx*dx+dy*dy;if(q<=1)k.put(x,y,33,q>.7?AU:q<.15?G:W)}   /* the headboard and its cartouche */
  for(let x=-20;x<=21;x++)for(const z of[-34,35])for(let y=58;y<=61;y++)k.put(x,y,z,y===59?G:M);for(let z=-33;z<=34;z++)for(const x of[-20,21])for(let y=58;y<=61;y++)k.put(x,y,z,y===59?G:M);
  for(let x=-6;x<=7;x++){const h=Math.round(2*Math.cos((x-.5)/7*Math.PI/2));for(let y=62;y<=61+h;y++){k.put(x,y,-34,M);k.put(x,y,35,M)}}   /* the cornice's shaped crests */
  /* the tester closed (KAIROS II, 28 Nov): a mahogany roof with a sunk panel and a gilt boss above, and below it the silk lining gathered in pleats to a gilt rosette over the bed */
  for(let x=-19;x<=20;x++)for(let z=-33;z<=34;z++){const pan=x>=-15&&x<=16&&z>=-29&&z<=30,a=Math.atan2(z-.5,x-.5),r=Math.hypot(x-.5,z-.5);
    k.put(x,58,z,r<2.2?AU:r<3.6?G:Math.floor((a+Math.PI)/(Math.PI/4))%2?W:dark(W,.18));k.put(x,59,z,M);k.put(x,60,z,M);k.put(x,61,z,pan?ML:M)}
  for(let x=-14;x<=15;x++){k.put(x,61,-29,G);k.put(x,61,30,G)}for(let z=-28;z<=29;z++){k.put(-15,61,z,G);k.put(16,61,z,G)}   /* the gilt bead round the panel */
  dsk(k,.5,62,.5,2.6,G);dsk(k,.5,63,.5,1.4,AU);
  for(let x=-18;x<=19;x++)for(const z of[-33,34])for(let y=52;y<=57;y++)k.put(x,y,z,(x+40)%(z<0?6:8)<(z<0?3:4)?W:dark(W,.15));for(let z=-32;z<=33;z++)for(const x of[-19,20])for(let y=52;y<=57;y++)k.put(x,y,z,(z+40)%8<4?W:dark(W,.15));   /* broad folds; the foot's a little closer */
  for(let x=-18;x<=19;x+=2){k.put(x,51,-33,AU);k.put(x,51,34,AU)}for(let z=-32;z<=33;z+=2){k.put(-19,51,z,AU);k.put(20,51,z,AU)}   /* the valance and fringe */
  for(let x=-17;x<=18;x++)for(let y=36;y<=51;y++)k.put(x,y,35,(x+40)%8<4?W:dark(W,.12));   /* the hanging behind the head, in broad folds, only where it shows above the headboard */
  for(const[cx,cz]of[[-19,-33],[20,-33]])for(let y=18;y<=51;y++){const w=y>=34&&y<=38?1:y>38?Math.round(1+(y-38)/13*3):Math.round(1+(34-y)/16*2);for(let t=1;t<=w;t++){const x=cx+(cx<0?t:-t);k.put(x,y,cz-1,t%2?W:dark(W,.2))}if(y===36)for(let t=1;t<=2;t++)k.put(cx+(cx<0?t:-t),y,cz-2,AU)}   /* the foot curtains, tied back */
  for(let x=-4;x<=5;x++)for(let y=42;y<=47;y++){if(Math.abs(x-.5)<=4.5-(y-42)*.75)k.put(x,y,34,y>=46?AU:G)}   /* the crest on the headboard */
  return{V:k.V,unit:BU,size:[2.4,3.6,4]}});
/* the State Bed: four turned and fluted mahogany posts with urn finials; a tester with a shaped, gilt-beaded cornice; hangings in the room's silk falling in folds, tied back at the foot posts
   with gold cords; a valance with a gold fringe; a carved headboard with a gilt cartouche; the bed made up: mattress, a turned-down sheet, a quilted coverlet, two pillows and a bolster */
def('bed4',BI('bed4'),o=>{const k=kit(),W=o.c||C.damask,M=o.wood||C.mah,ML=C.mahL,G=C.gilt,AU=C.gold,LI=C.linen,WH=C.white;
  for(const[x,z]of[[-19,-33],[20,-33],[-19,34],[20,34]]){turn(k,x,z,[[0,9,1.5,M],[10,11,1.9,ML],[12,15,1.2,M],[16,21,1.7,M],[22,23,1.2,ML]],M);flute(k,x,z,24,57,1.2,M,ML);turn(k,x,z,[[58,58,1.5,G],[59,60,1.1,AU],[61,62,1.5,G],[63,63,.6,AU]])}
  k.box(-18,4,-33,19,9,-33,M);k.box(-18,4,34,19,9,34,M);k.box(-19,4,-32,-19,9,33,M);k.box(20,4,-32,20,9,33,M);for(const z of[-33,34])for(let x=-16;x<=17;x+=6)k.box(x,5,z,x+3,8,z,ML);   /* rails with sunk panels */
  k.box(-18,10,-32,19,15,33,LI,'seat');k.box(-18,16,-32,19,16,22,W,'seat');for(let x=-18;x<=19;x++)for(let z=-32;z<=22;z++)if(((x+z+80)%8===0)||((x-z+80)%8===0))k.put(x,16,z,dark(W,.2),'seat');   /* the quilted coverlet */
  k.box(-18,16,23,19,17,25,WH);k.box(-18,15,-32,19,15,-32,AU);   /* the sheet turned down; a gold edge */
  for(let x=-17;x<=18;x++)for(let z=28;z<=32;z++){const d=Math.hypot(z-30,0);k.put(x,16,z,WH);k.put(x,17,z,WH);if(d<2)k.put(x,18,z,WH)}for(const x0 of[-14,3])for(let x=x0;x<=x0+11;x++)for(let z=24;z<=27;z++){k.put(x,17,z,'#f4efe2');k.put(x,18,z,x===x0||x===x0+11?'#e2dccb':'#f4efe2')}   /* bolster, pillows */
  for(let x=-17;x<=18;x++)for(let y=10;y<=41;y++){const ar=y>36&&Math.abs(x-.5)>Math.sqrt(Math.max(0,1-((y-36)/6)**2))*18;if(ar)continue;const pan=y>14&&y<35&&Math.abs(x-.5)<15;k.put(x,y,34,pan?ML:M)}
  for(let y=19;y<=31;y++)for(let x=-5;x<=6;x++){const dx=(x-.5)/6,dy=(y-25)/6;const q=dx*dx+dy*dy;if(q<=1)k.put(x,y,33,q>.7?AU:q<.15?G:W)}   /* the headboard and its cartouche */
  for(let x=-20;x<=21;x++)for(const z of[-34,35])for(let y=58;y<=61;y++)k.put(x,y,z,y===59?G:M);for(let z=-33;z<=34;z++)for(const x of[-20,21])for(let y=58;y<=61;y++)k.put(x,y,z,y===59?G:M);
  for(let x=-6;x<=7;x++){const h=Math.round(2*Math.cos((x-.5)/7*Math.PI/2));for(let y=62;y<=61+h;y++){k.put(x,y,-34,M);k.put(x,y,35,M)}}   /* the cornice's shaped crests */
  /* the tester closed (KAIROS II, 28 Nov): a mahogany roof with a sunk panel and a gilt boss above, and below it the silk lining gathered in pleats to a gilt rosette over the bed */
  for(let x=-19;x<=20;x++)for(let z=-33;z<=34;z++){const pan=x>=-15&&x<=16&&z>=-29&&z<=30,a=Math.atan2(z-.5,x-.5),r=Math.hypot(x-.5,z-.5);
    k.put(x,58,z,r<2.2?AU:r<3.6?G:Math.floor((a+Math.PI)/(Math.PI/12))%2?W:dark(W,.18));k.put(x,59,z,M);k.put(x,60,z,M);k.put(x,61,z,pan?ML:M)}
  for(let x=-14;x<=15;x++){k.put(x,61,-29,G);k.put(x,61,30,G)}for(let z=-28;z<=29;z++){k.put(-15,61,z,G);k.put(16,61,z,G)}   /* the gilt bead round the panel */
  dsk(k,.5,62,.5,2.6,G);dsk(k,.5,63,.5,1.4,AU);
  for(let x=-18;x<=19;x++)for(const z of[-33,34])for(let y=52;y<=57;y++)k.put(x,y,z,(x+40)%4<2?W:dark(W,.15));for(let z=-32;z<=33;z++)for(const x of[-19,20])for(let y=52;y<=57;y++)k.put(x,y,z,(z+40)%4<2?W:dark(W,.15));
  for(let x=-18;x<=19;x+=2){k.put(x,51,-33,AU);k.put(x,51,34,AU)}for(let z=-32;z<=33;z+=2){k.put(-19,51,z,AU);k.put(20,51,z,AU)}   /* the valance and fringe */
  for(let x=-17;x<=18;x++)for(let y=18;y<=51;y++)k.put(x,y,35,(x+40)%3===0?dark(W,.22):W);   /* the hanging behind the head, folded */
  for(const[cx,cz]of[[-19,-33],[20,-33]])for(let y=18;y<=51;y++){const w=y>=34&&y<=38?1:y>38?Math.round(1+(y-38)/13*3):Math.round(1+(34-y)/16*2);for(let t=1;t<=w;t++){const x=cx+(cx<0?t:-t);k.put(x,y,cz-1,(t+y)%3===0?dark(W,.2):W)}if(y===36)for(let t=1;t<=2;t++)k.put(cx+(cx<0?t:-t),y,cz-2,AU)}   /* the foot curtains, tied back */
  for(let x=-4;x<=5;x++)for(let y=42;y<=47;y++){if(Math.abs(x-.5)<=4.5-(y-42)*.75)k.put(x,y,34,y>=46?AU:G)}   /* the crest on the headboard */
  return{V:k.V,unit:BU,size:[2.4,3.6,4],mid:F.clipTo(P.build('bed4__broad',o).V,k.V)}});   /* its middle tier from the broad-fold carving (VOXEL III, 28 Nov) */
})(PROPS);
