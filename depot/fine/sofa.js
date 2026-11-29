/* sofa: carved on the fine grid in batch 1b (MOVEABLES, 28 Nov); footprint, box and heights of the old piece kept */
(function(P){const{def,kit,colors:C,fk:F}=P;const BU=F.U,BI=F.info,lite=F.lite,dark=F.dark,dsk=F.disc,turn=F.turn,ball=F.ball,rng2=(k,cx,y,cz,r,c,w)=>F.ring(k,cx,y,cz,r,c,w||1.1),kcut=(k,x,y,z)=>k.del(x,y,z,x,y,z);
/* the Drawing Room sofa (in the room's sage): a camel back in a carved mahogany show-wood frame, arms scrolling outward, six cabriole legs on brass castors, three loose cushions piped;
   its side tables: small mahogany tables on turned legs, one with a famille-rose vase of flowers, one with a brass lamp under a pleated silk shade */

def('sofa',BI('sofa'),o=>{const k=kit(),S=o.c||'#7f9a78',S2=lite(S,.14),S3=dark(S,.18),M=C.mah,ML=C.mahL;
  for(const x of[-26,-1,25])for(const z of[-8,9]){for(let y=0;y<=6;y++){const off=y<2?(z>0?1:-1):y<4?0:(z>0?-1:1)*0;k.put(x+(y<2?(x<0?-1:x>0?1:0):0),y,z+off,y===0?C.brass:M);k.put(x+1+(y<2?(x<0?-1:x>0?1:0):0),y,z+off,y===0?C.brass:M)}}   /* cabriole legs */
  k.box(-27,7,-9,28,9,10,M);for(let x=-24;x<=25;x++)k.put(x,8,10,(x+40)%6===0?ML:M);   /* the seat rail, carved */
  k.box(-25,10,-7,26,12,9,S);for(const[x0,x1]of[[-24,-9],[-7,8],[10,25]]){k.box(x0,13,-6,x1,15,9,S2,'seat');for(let x=x0;x<=x1;x++){k.put(x,15,9,S3);k.put(x,15,-6,S3)}for(let z=-6;z<=9;z++){k.put(x0,15,z,S3);k.put(x1,15,z,S3)}}   /* three loose cushions, piped */
  for(let x=-25;x<=26;x++){const h=Math.round(26+3.5*Math.cos((x-.5)/26*Math.PI/1.2));for(let y=10;y<=h;y++)for(let z=-10;z<=-7;z++)k.put(x,y,z,(y===h||z===-10)?M:(y>h-2?ML:S));for(let y=14;y<=h-3;y+=4)if((x+40)%5===0)k.put(x,y,-6,S3)}   /* the camel back, framed, buttoned */
  for(const s of[-1,1]){const x0=s<0?-28:27;for(let z=-9;z<=10;z++)for(let y=10;y<=19;y++){const sc=y>=17&&((s<0&&x0<-27)||(s>0&&x0>26));k.put(x0,y,z,y>=18?S2:S);k.put(x0-s,y,z,S)}for(let z=-9;z<=10;z++){k.put(x0+s,18,z,S2);k.put(x0+s,19,z,S2);k.put(x0+s,17,z,M)}for(let y=10;y<=19;y++)k.put(x0,y,10,M)}   /* the arms, scrolled out */
  return{V:k.V,unit:BU}});
})(PROPS);
