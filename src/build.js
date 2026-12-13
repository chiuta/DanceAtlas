// node src/build.js -> scrie ../index.html cu datele și textele interfeței incluse (apoi: node fff-kit/build.mjs release, vezi CONTRIBUTING.md)
const fs=require('fs'),path=require('path');
const R=__dirname;
const ordine=['standard','latino','social','swing','urban','romanesc','lume','scena','istorice','africa-latam','asia-oceania','europa','club','est-caucaz','nordic','caraibe-nord','brazilia','retro','balcani','romania-reg','orient-sud','asia-est','africa-reg','latam-reg','country','street2','tehnici','mediterana','obiecte','africa-est','africa-sud','pacific','asia-centrala','india-reg','vest-eu','iberia-it','sociale-mod','copii','datini','pop','valsuri','cabaret','siberia','fitness'];
const p=f=>path.join(R,'data',f+'.json');
const date=ordine.filter(f=>fs.existsSync(p(f))).map(f=>JSON.parse(fs.readFileSync(p(f),'utf8')));
const json=JSON.stringify(date).replace(/</g,'\\u003c');
const h=fs.readFileSync(path.join(R,'template.html'),'utf8').replace('/*DATE*/[]',()=>json).replace('/*I18N*/{}',()=>fs.readFileSync(path.join(R,'i18n/ui.json'),'utf8'));
fs.writeFileSync(path.join(R,'..','index.html'),h);
console.log('familii',date.length,'dansuri',date.reduce((n,j)=>n+j.dances.length,0),'KB',Math.round(h.length/1024));
