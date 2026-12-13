// usage: node validate.js data/<file>.json [...]
const fs=require('fs');let bad=0;const ids=new Set();
const F=['pereche','solo','grup','linie','cerc'],T=['pas','atingere','lovitura','saritura','pivot','alunecare'];
for(const f of process.argv.slice(2)){const E=[];let j;
 try{j=JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){console.log(f,'JSON invalid:',e.message);bad++;continue}
 const str=(o,k,p)=>{if(typeof o[k]!=='string'||!o[k].trim())E.push(p+'.'+k+' lipsa/nu e string')};
 const num=(o,k,p,a,b)=>{if(typeof o[k]!=='number'||o[k]<a||o[k]>b)E.push(`${p}.${k} trebuie numar in [${a},${b}]`)};
 if(!j.family)E.push('family lipsa');else['id','name','description'].forEach(k=>str(j.family,k,'family'));
 if(!Array.isArray(j.dances)||j.dances.length<8)E.push('dances: minim 8');
 (j.dances||[]).forEach((d,i)=>{const p='dances['+i+']('+d.id+')';
  ['id','name','origin','era','meter','summary','character','posture','music'].forEach(k=>str(d,k,p));
  if(!/^[a-z0-9-]+$/.test(d.id||''))E.push(p+'.id kebab-case ascii');if(ids.has(d.id))E.push(p+' id duplicat');ids.add(d.id);
  if(!/^\d+\/\d+$/.test(d.meter||''))E.push(p+'.meter gen "4/4"');
  num(d,'beatsPerBar',p,2,12);num(d,'difficulty',p,1,5);
  if(!d.bpm)E.push(p+'.bpm lipsa');else{num(d.bpm,'min',p+'.bpm',30,320);num(d.bpm,'max',p+'.bpm',30,320);num(d.bpm,'default',p+'.bpm',d.bpm.min||30,d.bpm.max||320)}
  if(!F.includes(d.formation))E.push(p+'.formation in '+F);
  for(const[k,a,b]of[['tips',3,5],['mistakes',2,4]])if(!Array.isArray(d[k])||d[k].length<a||d[k].length>b||d[k].some(s=>typeof s!=='string'))E.push(`${p}.${k}: ${a}-${b} stringuri`);
  if(!Array.isArray(d.figures)||d.figures.length<2||d.figures.length>3)E.push(p+'.figures: 2-3');
  (d.figures||[]).forEach((g,k)=>{const q=p+'.figures['+k+']';str(g,'name',q);str(g,'description',q);num(g,'beats',q,2,32);
   const pos=(o,r)=>{if(!o)return E.push(r+' lipsa');num(o,'x',r,-3,3);num(o,'y',r,-3,3);num(o,'rot',r,-360,360)};
   if(!g.start)E.push(q+'.start lipsa');else{pos(g.start.L,q+'.start.L');pos(g.start.R,q+'.start.R')}
   if(!Array.isArray(g.steps)||g.steps.length<4||g.steps.length>20)E.push(q+'.steps: 4-20');
   let last=0;(g.steps||[]).forEach((s,n)=>{const r=q+'.steps['+n+']';
    num(s,'t',r,0,(g.beats||32)-0.01);if(s.t<last)E.push(r+'.t descrescator');last=s.t;
    str(s,'count',r);str(s,'text',r);if(s.foot!=='L'&&s.foot!=='R')E.push(r+'.foot L/R');
    if(!T.includes(s.type))E.push(r+'.type in '+T);pos(s,r)})})});
 console.log(f,E.length?'ERORI:\n  '+E.slice(0,40).join('\n  '):'OK ('+j.dances.length+' dansuri)');bad+=E.length}
process.exit(bad?1:0);
