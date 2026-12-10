import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,mkdtemp,rename,rm,stat,copyFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,dirname,join} from 'node:path';
import {buildSyntaxisGlass} from './build-syntaxis-glass.mjs';

const root=resolve(import.meta.dirname,'..');
const output=resolve(process.argv[2]||'_site');
const parent=dirname(output);
await mkdir(parent,{recursive:true});
assert.equal(await stat(output).then(()=>true,error=>{if(error.code==='ENOENT')return false;throw error;}),false,'Use a new output directory');
const stage=await mkdtemp(join(parent,'.syntaxis-glass-'));
const files=['index.html','app.js','style.css','corpus.js','sw.js','manifest.webmanifest','icon.svg','Syntaxis.html','icons/icon-192.png','icons/icon-512.png'];
const blob=data=>createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex');
const unique=(s,a,b)=>{assert.equal(s.split(a).length,2,'Unexpected template: '+a);return s.replace(a,b);};
try{
 const original=Object.fromEntries(await Promise.all(files.map(async name=>[name,await readFile(join(root,name))])));
 const sw=original['sw.js'].toString(),html=original['index.html'].toString();
 const oldVersion=sw.match(/VERSION="([^"]+)"/)?.[1];
 const oldBlobText=sw.match(/const BLOBS=(\{[^\n]+\});/)?.[1];
 assert.ok(oldVersion&&oldBlobText);
 const blobs=JSON.parse(oldBlobText);
 for(const [name,sha] of Object.entries(blobs))assert.equal(blob(original[name]),sha,'Source release inconsistent: '+name);
 assert.ok(original['Syntaxis.html'].includes(original['app.js']),'Standalone app mismatch');
 assert.ok(original['Syntaxis.html'].includes(original['corpus.js']),'Standalone corpus mismatch');
 for(const name of files){await mkdir(dirname(join(stage,name)),{recursive:true});await writeFile(join(stage,name),original[name]);}
 await buildSyntaxisGlass(stage,root);
 const opticalSource=['surface.js','runtime.js','styles.css','adapter.js','syntaxis.css'];
 for(const name of opticalSource)await copyFile(join(root,'glass-src',name),join(stage,'glass',name));
 const opticalNames=(await readdir(join(stage,'glass'))).sort();
 const opticalHash=createHash('sha256');
 for(const name of opticalNames){opticalHash.update(name);opticalHash.update(await readFile(join(stage,'glass',name)));}
 const opticalDir='glass-'+opticalHash.digest('hex').slice(0,16);
 await rename(join(stage,'glass'),join(stage,opticalDir));
 const added=opticalNames.map(name=>opticalDir+'/'+name);
 const versionHash=createHash('sha256');
 for(const name of files){versionHash.update(name);versionHash.update(original[name]);}
 for(const name of added){const bytes=await readFile(join(stage,name));blobs[name]=blob(bytes);versionHash.update(name);versionHash.update(bytes);}
 versionHash.update(await readFile(import.meta.filename));
 const version=oldVersion+'-cristal-'+versionHash.digest('hex').slice(0,12);
 const updatedHTML=unique(unique(unique(html.replaceAll(oldVersion,version),'</head>','<link rel="stylesheet" href="./'+opticalDir+'/syntaxis.css"></head>'),
   '<div id="help" class="helpPanel" hidden>','<div id="help" class="helpPanel" hidden><label class="glass-preference">Estilo de la interfaz <select id="glassStyle"><option value="classic">Clásico</option><option value="glass">Cristal</option><option value="auto">Automático</option></select></label>'),
   '</body>','<script type="module" src="./'+opticalDir+'/adapter.js"></script></body>');
 let updatedSW=unique(sw.replaceAll(oldVersion,version),oldBlobText,JSON.stringify(blobs));
 const assets=updatedSW.match(/const ASSETS=(\[[^\n]+\]);/)?.[1];assert.ok(assets);
 updatedSW=unique(updatedSW,'const ASSETS='+assets+';','const ASSETS='+assets.slice(0,-1)+','+added.map(name=>JSON.stringify('./'+name)).join(',')+'];');
 updatedSW=unique(updatedSW,'throw Error("Versión de aplicación incompleta");','throw Error("Versión de aplicación incompleta");\n  if(!html.includes("./'+opticalDir+'/adapter.js")||!html.includes("./'+opticalDir+'/syntaxis.css"))throw Error("Recursos ópticos incompletos");');
 await writeFile(join(stage,'index.html'),updatedHTML);
 await writeFile(join(stage,'sw.js'),updatedSW);
 await writeFile(join(stage,'.nojekyll'),'');
 // The app, style, corpus and standalone notebook remain exactly the source.
 for(const name of ['app.js','style.css','corpus.js','Syntaxis.html'])assert.equal(blob(await readFile(join(stage,name))),blob(original[name]),name);
 await rename(stage,output);
 console.log('Syntaxis '+version+' | '+added.length+' local optical assets | '+output);
}finally{await rm(stage,{recursive:true,force:true});}
