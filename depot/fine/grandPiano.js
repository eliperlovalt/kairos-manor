/* grandPiano: carved on the fine grid in batch 1b (MOVEABLES, 28 Nov); the bar for the line */
(function(P){const{def,kit,colors:C,fk:F}=P;const BU=F.U,BI=F.info,lite=F.lite,dark=F.dark,dsk=F.disc,turn=F.turn,flute=F.flute;
/* the grand piano (Music Room): a curved ebony case, its bentside sweeping to the tail; the lid raised on a slender prop; the soundboard and brass strings within; a fretted music desk;
   ivory and ebony keys between scrolled cheeks; a lyre with three brass pedals; three turned legs on brass castors; the stool buttoned in the room's pale blue. Footprint, box and heights as before */
def('grandPiano',BI('grandPiano'),o=>{const k=kit(),E=o.c||C.ebony,E2=lite(E,.14),BL='#9db8cc',SP='#c9a86a',BR=C.brass,IV='#f2ecd8';
  const xr=z=>{if(z>=4)return 17;const t=(z+28)/32;return Math.round(-16+33*(.3+.7*Math.sin(t*Math.PI/2)))};   /* the bentside */
  for(let z=-28;z<=23;z++){const r=xr(z);for(let x=-16;x<=r;x++){const rim=x===-16||x===r||z===-28||z===23||(x===r-1&&xr(z+1)<r)||(x>xr(z-1)&&z>-28);
      if(rim){for(let y=18;y<=24;y++)k.put(x,y,z,y===24?E2:E)}else{k.put(x,18,z,E);k.put(x,21,z,SP);if((x+40)%4===0&&z<20)k.put(x,22,z,BR)}}}   /* the case, the soundboard, the strings */
  for(let z=-26;z<=21;z++){const r=xr(z)-1;for(let x=-15;x<=r;x++){const y=25+Math.round((x+16)*.73);if(y<=49)k.put(x,y,z,(x+z)%11===0?E2:E,'lid')}}   /* the lid, hinged at the spine */
  k.box(11,25,-2,11,25+Math.round(27*.73)-1,-2,E2);   /* its prop */
  for(let x=-16;x<=17;x++){k.put(x,17,24,E);k.put(x,17,25,E)}for(let x=-14;x<=15;x++){for(let z=25;z<=29;z++)k.put(x,18,z,E);for(let z=25;z<=28;z++)k.put(x,19,z,IV);const i=(x+42)%7;if([0,1,3,4,5].includes(i))for(let z=25;z<=26;z++)k.put(x,20,z,C.black)}
  for(const x of[-16,-15,16,17])for(let y=17;y<=22;y++)for(let z=24;z<=29;z++)if(!(y>=21&&z>=27))k.put(x,y,z,E);   /* the cheeks, scrolled at the front */
  for(let x=-9;x<=9;x++)for(let y=25;y<=32;y++){const fret=(y>26&&y<31&&x>-8&&x<8)&&((x+y)%3===0);if(!fret)k.put(x,y,22,y===25||y===32||Math.abs(x)===9?E2:E)}   /* the fretted music desk */
  for(const[x,z]of[[-13,20],[14,20],[-4,-20]]){turn(k,x+.5,z+.5,[[0,1,1.6,BR],[2,3,1.3],[4,7,2.1],[8,9,1.4],[10,13,2.0],[14,17,2.6]],E)}   /* the legs on castors */
  for(const sx of[-2,2])for(let y=4;y<=16;y++){const x=sx>0?Math.round(1+Math.sin((y-4)/12*Math.PI)*2):Math.round(-Math.sin((y-4)/12*Math.PI)*2);k.put(x,y,20,E)}k.box(-2,3,19,3,3,21,E);for(const x of[-1,1,3])k.box(x,2,21,x,2,23,BR);   /* the lyre and pedals */
  for(const[x,z]of[[-8,41],[9,41],[-8,48],[9,48]])turn(k,x+.5,z+.5,[[0,9,1.2],[10,10,1.6]],E);k.box(-9,10,40,10,11,49,E);for(let x=-9;x<=10;x++)for(let z=40;z<=49;z++){k.put(x,12,z,BL,'seat');k.put(x,13,z,(x+z)%4===0&&x>-8&&x<9&&z>40&&z<49?dark(BL,.35):BL,'seat')}   /* the stool */
  return{V:k.V,unit:BU,size:[1.9,2.8,4.4]}});
})(PROPS);
