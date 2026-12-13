const fs=require('fs');const D=__dirname+'/data/';const out={};const add=(k,m)=>{(out[k]=out[k]||[]).push(m)};
const all=[];const ONLY=(process.env.FILES||'').split(',').filter(Boolean);const cnt=new Map();for(const f of fs.readdirSync(D))JSON.parse(fs.readFileSync(D+f)).dances.forEach(d=>{[...d.tips,...d.mistakes].forEach(t=>cnt.set(t.toLowerCase(),(cnt.get(t.toLowerCase())||0)+1));if(!ONLY.length||ONLY.includes(f.replace('.json','')))all.push({f,d})});
const sim=(a,b)=>{const A=new Set(a.toLowerCase().split(/\W+/)),B=new Set(b.toLowerCase().split(/\W+/));let i=0;A.forEach(x=>B.has(x)&&i++);return i/Math.max(1,Math.min(A.size,B.size))};
const tipsSeen=new Map(),misSeen=new Map();
for(const{f,d}of all){const id=f.replace('.json','')+':'+d.id;
 // diacritice cu sedila
 const txt=JSON.stringify(d);if(/[şţŞŢ]/.test(txt))add('sedila',id);
 if(/\s{2,}| /.test(d.summary))add('spatii',id);
 // lungimi
 for(const k of['summary','character','posture','music'])if(d[k].length<40)add('text-scurt',id+'.'+k+' ('+d[k].length+')');
 if(d.summary.length>500)add('summary-lung',id);
 // bpm / meter
 const[n,m]=d.meter.split('/').map(Number);if(d.bpm.min>d.bpm.max)add('bpm',id);
 if(d.bpm.max/d.bpm.min>2.2)add('bpm-interval-larg',id+' '+d.bpm.min+'-'+d.bpm.max);
 // tips/mistakes duplicate
 for(const t of d.tips)if(cnt.get(t.toLowerCase())>1)add('tips-identice-cu-alt-dans',id+': '+t);
 for(const t of d.mistakes)if(cnt.get(t.toLowerCase())>1)add('mistakes-identice-cu-alt-dans',id+': '+t);
 if(d.tips.some((t,i)=>d.tips.some((u,j)=>i<j&&sim(t,u)>.85)))add('tips-aproape-duplicate-in-dans',id);
 // figuri
 d.figures.forEach((g,gi)=>{const q=id+'.f'+gi;
  const L=g.steps.length;
  // counts
  g.steps.forEach((s,k)=>{
   const prev=g.steps.filter((x,i)=>i<k&&x.foot===s.foot).pop();const from=prev||g.start[s.foot];
   const dist=Math.hypot(s.x-from.x,s.y-from.y);
   if(dist>2.2&&s.type!=='saritura')add('pas-prea-lung',q+'.s'+k+' '+dist.toFixed(1)+' '+s.foot);
   if(s.t>=g.beats)add('t>=beats',q);
   if(Math.abs(s.x)>3||Math.abs(s.y)>3)add('in-afara-limitelor',q);
   if(s.text.length>110)add('text-pas-lung',q+'.s'+k);
   if(s.text.length<8)add('text-pas-scurt',q+'.s'+k);
  });
  // picior consecutiv acelasi la acelasi t fara saritura
  for(let k=1;k<L;k++){const a=g.steps[k-1],b=g.steps[k];if(a.t===b.t&&a.foot===b.foot)add('acelasi-picior-acelasi-t',q+'.s'+k)}
  // repetate identic
  const key=s=>[s.foot,s.type,s.x,s.y,s.rot].join();
  // oglinda / copie intre figuri
  if(gi>0){const p=d.figures[0];const sig=h=>h.steps.map(s=>s.type+(s.foot==='L'?'R':'L')+(-s.x)+','+s.y).join('|');const sig2=h=>h.steps.map(s=>s.type+s.foot+s.x+','+s.y).join('|');
   if(sig(g)===sig2(p)||sig2(g)===sig2(p))add('figura-oglinda-sau-copie',q);
   if(g.name.toLowerCase()===p.name.toLowerCase())add('nume-figura-identic',q)}
  // pasi in aceeasi pozitie pentru ambele picioare (suprapunere)
  const pos={L:{...g.start.L},R:{...g.start.R}};g.steps.forEach((s,k)=>{pos[s.foot]=s;if(Math.hypot(pos.L.x-pos.R.x,pos.L.y-pos.R.y)<.15)add('talpi-suprapuse',q+'.s'+k)});
  // inchidere bucla
  const end={L:g.start.L,R:g.start.R};g.steps.forEach(s=>end[s.foot]=s);
  const dl=Math.hypot(end.L.x-g.start.L.x,end.L.y-g.start.L.y),dr=Math.hypot(end.R.x-g.start.R.x,end.R.y-g.start.R.y);
  if(Math.max(dl,dr)>1.6)add('bucla-neinchisa(>1.6)',q+' '+Math.max(dl,dr).toFixed(1));
  // count vs t: primul pas la t=0 e de obicei "1"
  const withCount=g.steps.filter(s=>/^\d+$/.test(s.count));
  if(g.steps[0].t>1.5)add('primul-pas-tarziu',q);
  // beats multiple de beatsPerBar
  if(g.beats%d.beatsPerBar!==0&&!/\/(16|8)$/.test(d.meter))add('beats-nu-multiplu-de-masura',q+' beats='+g.beats+' bpb='+d.beatsPerBar);
  if(g.description.length<20)add('descriere-figura-scurta',q);
 });
}
let t=0;for(const[k,v]of Object.entries(out)){t+=v.length;console.log('\n## '+k+' ('+v.length+')');console.log(process.env.FILES?v.join('\n'):v.slice(0,12).join('\n'))}
console.log('\nTOTAL probleme',t,'dansuri',all.length);
fs.writeFileSync('/dev/null',JSON.stringify(out));
