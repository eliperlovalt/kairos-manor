/* globe: carved on the fine grid in batch 1b (MOVEABLES, 28 Nov); footprint, box and heights of the old piece kept */
(function(P){const{def,kit,colors:C,fk:F}=P;const BU=F.U,BI=F.info,lite=F.lite,dark=F.dark,dsk=F.disc,turn=F.turn,ball=F.ball,rng2=(k,cx,y,cz,r,c,w)=>F.ring(k,cx,y,cz,r,c,w||1.1),kcut=(k,x,y,z)=>k.del(x,y,z,x,y,z);
/* the floor globe for the Library: the world on the fine grid in a full brass meridian, a flat horizon ring with its degrees, carried on three turned walnut legs joined by a stretcher, a compass under */

def('globe',BI('globe'),o=>{const k=kit(),sd=(o.seed||0)*1.7,W=C.wal,WL='#6b4a2d',BR='#c9a227',cy=33;
  ball(k,.5,cy,.5,8.2,(x,y,z)=>{const X=(x-.5)/2,Y=(y-cy)/2,Z=(z-.5)/2,n=Math.sin(X*.9+sd+Y*.5)+Math.cos(Z*.8-Y*.6+sd*.6)+Math.sin((X+Z)*.45+sd*1.3);return Math.abs(Y)>=3.7?'#eef2f4':n>1.6?'#c9b88a':n>.75?'#5f8a4a':'#3f78a8'});
  for(let a=0;a<Math.PI*2;a+=.04){const x=Math.round(.5+Math.cos(a)*13-.5),y=Math.round(cy+Math.sin(a)*13);if(y>=cy-11)k.put(x,y,0,BR)}k.box(0,46,0,1,48,1,BR);   /* the meridian, standing proud of the world as the old one did, and its pivot */
  for(let x=-11;x<=12;x++)for(let z=-11;z<=12;z++){const d=Math.hypot(x-.5,z-.5);if(d<=11.4&&d>9.3)k.put(x,cy,z,d>10.8?lite(WL,.3):WL)}   /* the horizon ring, its paper band of degrees round the rim */
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2+.3;for(let y=0;y<cy;y++){const r=10.2-(y<4?0:0),x=.5+Math.cos(a)*r,z=.5+Math.sin(a)*r,pr=y<2?1.4:y<6?1.0:y<10?1.3:y<26?1.0:1.2;dsk(k,x,y,z,pr,W)}}   /* three turned legs */
  rng2(k,.5,8,.5,10.2,W,1.3);for(let i=0;i<3;i++){const a=i/3*Math.PI*2+.3;for(let s=3;s<=10;s+=1)k.put(Math.round(.5+Math.cos(a)*s-.5),8,Math.round(.5+Math.sin(a)*s-.5),W)}dsk(k,.5,8,.5,2.4,BR);   /* the stretcher and its compass */
  return{V:k.V,unit:BU,size:[1.5,2.8,1.3]}});
})(PROPS);
