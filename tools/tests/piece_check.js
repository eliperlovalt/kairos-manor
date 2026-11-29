/* The carving line's check (WO-M4): no browser. node tools/tests/piece_check.js [kind ...]   (default: every depot/fine/<kind>.js)
   Loads the page's props (src/index.html, with any embedded fine pieces taken out, so the old piece is the old one), then the kit and each piece, and for each piece:
   near and middle triangles by the house's own greedyQuads and propHalf (r.mid when the piece gives one); fails on
   - a syntax or build error;
   - near over its cap, or middle over its cap, over half the near, or over 2,000 for a centrepiece (caps in depot/fine/_caps.json);
   - the fine and middle boxes not agreeing to one fine cell (pinst_test's rule; the middle copy is drawn a quarter middle cell over);
   - the box (footprint, top) or the seat height differing from the old piece by more than one old cell (.115).
   Exit 1 on any failure. A carver hands in only a piece that passes. */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..','..'),FINE=path.join(ROOT,'depot','fine');
const page=fs.readFileSync(path.join(ROOT,'src','index.html'),'utf8').replace(/\/\* <fine-pieces> \*\/[\s\S]*?\/\* <\/fine-pieces> \*\//,'');
const i0=page.indexOf('const PROPS=(()=>{'),ph=page.indexOf('function propHalf(');let e0=-1;for(const m of page.matchAll(/\}\)\(PROPS\);/g))if(m.index<ph)e0=m.index+m[0].length;
const GQ=page.match(/function greedyQuads\(V,opt\)\{[\s\S]*?\n  return Q\}/)[0],PH=page.slice(ph,page.indexOf('\nfunction ',ph+10));
const stub=new Proxy(function(){},{get:()=>stub,apply:()=>stub,construct:()=>stub});
const doc={createElement:()=>({getContext:()=>stub,width:0,height:0})};
const box=(V,u)=>{let a=[1e9,-1e9,1e9,-1e9,1e9,-1e9],seat=-1e9;for(const v of V.values()){a[0]=Math.min(a[0],v[0]);a[1]=Math.max(a[1],v[0]);a[2]=Math.min(a[2],v[1]);a[3]=Math.max(a[3],v[1]);a[4]=Math.min(a[4],v[2]);a[5]=Math.max(a[5],v[2]);if(v[4]==='seat')seat=Math.max(seat,v[1])}
  return{x0:(a[0]-.5)*u,x1:(a[1]+.5)*u,y0:a[2]*u,y1:(a[3]+1)*u,z0:(a[4]-.5)*u,z1:(a[5]+.5)*u,seat:seat>-1e9?(seat+1)*u:null,c:a}};
const caps=JSON.parse(fs.readFileSync(path.join(FINE,'_caps.json'),'utf8'));
const want=process.argv.slice(2),files=fs.readdirSync(FINE).filter(f=>f.endsWith('.js')&&!f.startsWith('_')).map(f=>f.slice(0,-3)).filter(k=>!want.length||want.includes(k)).sort();
const load=extra=>{const M={exports:{}};new Function('module','window','THREE','document',page.slice(i0,e0)+'\n'+GQ+'\n'+PH+'\n'+extra+'\n;module.exports={PROPS,greedyQuads,propHalf};')(M,{},stub,doc);return M.exports};
let bad=0;const OLD=load('');const kitSrc=fs.readFileSync(path.join(FINE,'_kit.js'),'utf8');
try{load(kitSrc)}catch(e){console.log('FAIL _kit.js:',e.message);process.exit(1)}
console.log('kind'.padEnd(22),'near'.padStart(6),'cap'.padStart(6),'middle'.padStart(7),'cap'.padStart(6),'  box d','  verdict');
for(const k of files){const fail=[],src=fs.readFileSync(path.join(FINE,k+'.js'),'utf8'),cap=caps[k];let NEW;
  try{NEW=load(kitSrc+'\n'+src)}catch(e){console.log(k.padEnd(22),'FAIL syntax:',e.message);bad++;continue}
  let r;try{r=NEW.PROPS.build(k,{})}catch(e){console.log(k.padEnd(22),'FAIL build:',e.message);bad++;continue}
  if(!cap)fail.push('no cap in _caps.json');
  const u=r.unit,fine=Math.abs(u-NEW.PROPS.PU2)<1e-9;if(!fine)fail.push('not on the fine grid (unit '+u+')');
  const near=NEW.greedyQuads(r.V,{}).length*2,H=NEW.propHalf(r.mid||r.V),mid=NEW.greedyQuads(H,{}).length*2;
  /* the boxes: fine as pinst_test reads it, middle as pbox draws the halved copy */
  const f=box(r.V,u),hb=box(H,2*u),hs=.25*2*u,m={x0:hb.x0+hs,x1:hb.x1+hs,y0:hb.y0,y1:hb.y1,z0:hb.z0+hs,z1:hb.z1+hs};
  const d=Math.max(...['x0','x1','y0','y1','z0','z1'].map(a=>Math.abs(f[a]-m[a])));if(d>u*1.05)fail.push('fine and middle boxes differ by '+d.toFixed(3));
  if(cap){if(near>cap.near)fail.push('near '+near+' over '+cap.near);const mc=Math.min(cap.mid||1e9,cap.centre?2000:1e9);if(mid>mc)fail.push('middle '+mid+' over '+mc);if(mid>near/2)fail.push('middle over half the near')}
  /* the old piece's footprint, top and seat */
  let old=null;try{old=OLD.PROPS.build(k,{})}catch(e){}
  if(old&&!cap?.newKind){const o=box(old.V,old.unit),T=.12,wv=cap?.waive||{};for(const a of['x0','x1','z0','z1','y1'])if(Math.abs(o[a]-f[a])>T&&!wv[a])fail.push(a+' '+f[a].toFixed(2)+' (old '+o[a].toFixed(2)+')');
    if(o.seat!=null&&(f.seat==null||Math.abs(o.seat-f.seat)>T))fail.push('seat '+(f.seat==null?'none':f.seat.toFixed(2))+' (old '+o.seat.toFixed(2)+')')}
  else if(!old&&!cap?.newKind)fail.push('no old piece of that name (mark newKind in _caps.json if it is new)');
  /* the house's own options for this kind (cap.opts): each must keep within the caps too */
  for(const op of(cap&&cap.opts)||[]){try{const r2=NEW.PROPS.build(k,op),n2=NEW.greedyQuads(r2.V,{}).length*2,m2=NEW.greedyQuads(NEW.propHalf(r2.mid||r2.V),{}).length*2,mc=Math.min(cap.mid||1e9,cap.centre?2000:1e9);if(n2>cap.near)fail.push(JSON.stringify(op)+' near '+n2);if(m2>mc)fail.push(JSON.stringify(op)+' middle '+m2)}catch(e){fail.push(JSON.stringify(op)+' build: '+e.message)}}
  if(fail.length)bad++;console.log(k.padEnd(22),String(near).padStart(6),String(cap?cap.near:'-').padStart(6),String(mid).padStart(7),String(cap?Math.min(cap.mid||1e9,cap.centre?2000:1e9):'-').padStart(6),d.toFixed(3).padStart(7),'  '+(fail.length?'FAIL '+fail.join('; '):'ok'))}
console.log(bad?'piece_check: '+bad+' failed':'piece_check: all '+files.length+' passed');process.exit(bad?1:0);
