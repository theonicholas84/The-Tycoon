// Dependency-free static build for restricted/offline development environments.
import {cp,mkdir,rm,readFile,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist');await cp('public','dist',{recursive:true});await cp('src','dist/src',{recursive:true});await cp('index.html','dist/index.html');let entry=await readFile('dist/src/main.js','utf8');await writeFile('dist/src/main.js',entry.replace('import.meta.env?.PROD','true'));console.log('Static fallback build: dist/');
