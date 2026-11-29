/* What a carver must keep: the old piece's info, box, seat and size, in blocks and in fine cells (.0575). node tools/tests/piece_old.js kind [kind ...] */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..','..');
const page=fs.readFileSync(path.join(ROOT,'src','index.html'),'utf8').replace(/\/\* <fine-pieces> \*\/[\s\S]*?\/\* <\/fine-pieces> \*\//,'');
const i0=page.indexOf('const PROPS=(()=>{'),ph=page.indexOf('function propHalf(');let e0=-1;for(const m of page.matchAll(/\}\)\(PROPS\);/g))if(m.index<ph)e0=m.index+m[0].length;
const GQ=page.match(/function greedyQuads\(V,opt\)\{[\s\S]*?\n  return Q\}/)[0];
const stub=new Proxy(function(){},{get:()=>stub,apply:()=>stub,construct:()=>stub});
const M={exports:{}};new Function('module','window','THREE','document',page.slice(i0,e0)+'\n'+GQ+'\n;module.exports={PROPS,greedyQuads};')(M,{},stub,{createElement:()=>({getContext:()=>stub})});const{PROPS,greedyQuads}=M.exports,U=PROPS.PU2;
for(const k of process.argv.slice(2)){let r;try{r=PROPS.build(k,{})}catch(e){console.log(k,'no such piece');continue}const u=r.unit;let a=[1e9,-1e9,1e9,-1e9,1e9,-1e9],seat=null,parts=new Set(),cols=new Map();
  for(const v of r.V.values()){a[0]=Math.min(a[0],v[0]);a[1]=Math.max(a[1],v[0]);a[2]=Math.min(a[2],v[1]);a[3]=Math.max(a[3],v[1]);a[4]=Math.min(a[4],v[2]);a[5]=Math.max(a[5],v[2]);parts.add(v[4]||'b');cols.set(v[3],(cols.get(v[3])||0)+1);if(v[4]==='seat')seat=Math.max(seat??-1e9,v[1])}
  const b=[(a[0]-.5)*u,(a[1]+.5)*u,a[2]*u,(a[3]+1)*u,(a[4]-.5)*u,(a[5]+.5)*u],f=x=>Math.round(x/U);
  console.log(JSON.stringify({kind:k,info:PROPS.info[k]||null,unit:u,size:r.size||null,anchor:r.anchor||null,parts:[...parts],
    box_blocks:{x:[+b[0].toFixed(3),+b[1].toFixed(3)],y:[+b[2].toFixed(3),+b[3].toFixed(3)],z:[+b[4].toFixed(3),+b[5].toFixed(3)]},
    fill_fine_cells:{note:'fill these cell ranges (inclusive) to keep the old box within the check (.12); a fine cell c spans (c-.5)*U..(c+.5)*U in x,z and c*U..(c+1)*U in y, U=.0575',x:[Math.round(b[0]/U+.5),Math.round(b[1]/U-.5)],y:[Math.round(b[2]/U),Math.round(b[3]/U)-1],z:[Math.round(b[4]/U+.5),Math.round(b[5]/U-.5)]},
    seat_top_blocks:seat==null?null:+((seat+1)*u).toFixed(3),old_near_tris:greedyQuads(r.V,{}).length*2,colours:[...cols].sort((p,q)=>q[1]-p[1]).slice(0,8).map(c=>c[0])}))}
