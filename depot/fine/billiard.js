/* billiard: carved on the fine grid in batch 1b (MOVEABLES, 28 Nov); footprint, box and heights of the old piece kept */
(function(P){const{def,kit,colors:C,fk:F}=P;const BU=F.U,BI=F.info,lite=F.lite,dark=F.dark,dsk=F.disc,turn=F.turn,ball=F.ball,rng2=(k,cx,y,cz,r,c,w)=>F.ring(k,cx,y,cz,r,c,w||1.1),kcut=(k,x,y,z)=>k.del(x,y,z,x,y,z);
/* the billiard table, English, full size: eight bulbous turned mahogany legs, a panelled frame, moulded rails with cushions, six netted pockets with brass plates; on the green cloth
   the baulk line, the D and the spots; the red, the white and the spot white. Its light: three green enamel shades on a brass frame, hung on two rods (billiardLightN) */

def('billiard',BI('billiard'),o=>{const k=kit(),M=C.mah,ML=C.mahL,BZ=C.baize,BZ2=dark(C.baize,.18),BR=C.brass,NET='#3a2418';
  for(const x of[-18.5,19.5])for(const z of[-35.5,-11.5,12.5,36.5])turn(k,x,z,[[0,2,2.3],[3,4,1.5],[5,10,2.8],[11,12,1.6],[13,14,2.4,ML]],M);
  k.box(-22,15,-40,23,21,41,M);for(const z of[-40,41])for(let x=-19;x<=20;x+=8)k.box(x,16,z,x+5,20,z,ML);for(const x of[-22,23])for(let z=-37;z<=38;z+=10)k.box(x,16,z,x,20,z+7,ML);   /* the frame, panelled */
  k.box(-22,22,-40,23,25,41,M);k.box(-19,22,-37,20,22,38,BZ);for(let x=-19;x<=20;x++)for(const z of[-37,38])k.box(x,22,z,x,25,z,M);k.box(-21,25,-39,22,25,40,ML);
  for(let x=-19;x<=20;x++)for(let z=-37;z<=38;z++){for(let y=23;y<=25;y++)kcut(k,x,y,z)}for(let x=-19;x<=20;x++){k.put(x,23,-37,BZ2);k.put(x,23,38,BZ2)}for(let z=-37;z<=38;z++){k.put(-19,23,z,BZ2);k.put(20,23,z,BZ2)}   /* the bed and its cushions */
  for(let x=-18;x<=19;x++)for(let z=-36;z<=37;z++)k.put(x,22,z,BZ);
  for(const[x,z]of[[-20,-38],[21,-38],[-20,39],[21,39],[-20,.5],[21,.5]]){for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)for(let y=22;y<=25;y++)kcut(k,Math.round(x)+dx,y,Math.round(z)+dz);for(let y=17;y<=21;y++)dsk(k,x,y,z,1.4,y===21?BR:NET);dsk(k,x,25,z,2.4,BR);for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)kcut(k,Math.round(x)+dx,25,Math.round(z)+dz)}   /* the pockets */
  for(let x=-18;x<=19;x++)k.put(x,22,22,'#e8ece6');for(let a=0;a<=Math.PI;a+=.06)k.put(Math.round(.5+Math.cos(a)*6.5-.5),22,Math.round(22+Math.sin(a)*6.5),'#e8ece6');   /* the baulk line and the D */
  for(const[x,z]of[[0,-26],[0,0],[0,22]])k.put(x,22,z,'#e8ece6');
  for(const[x,z,c]of[[0,-24,'#b8202a'],[-3,18,'#f4f1ea'],[3,18,'#f0e6b0']])ball(k,x+.5,24,z+.5,1.5,c);
  return{V:k.V,unit:BU,size:[2.6,1.4,4.7]}});
})(PROPS);
