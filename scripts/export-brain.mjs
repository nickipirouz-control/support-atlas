import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {ROOT,buildVault} from './atlas.mjs';

const args=process.argv.slice(2);
const renderPng=args.includes('--png');
const moduleIndex=args.indexOf('--sharp-module');
const modulePath=moduleIndex>=0?args[moduleIndex+1]:null;
if(moduleIndex>=0&&(!modulePath||modulePath.startsWith('--'))) throw new Error('--sharp-module benötigt einen lokalen Modulpfad.');
const {vaultPath}=await buildVault();
const svg=await fs.readFile(path.join(vaultPath,'Wissensgehirn.svg'),'utf8');
// Published artwork must not contain links to a contributor's local Windows folders.
const publicSvg=svg.replace(/<a href="obsidian:[^"]*">/g,'').replace(/<\/a>/g,'');
if(/obsidian:\/\/|file:\/\/|(?:^|[\s"'=])[A-Za-z]:[\\/]/.test(publicSvg)) throw new Error('Lokaler Pfad im Dokumentationsbild.');
const imageDirectory=path.join(ROOT,'docs/images');
await fs.mkdir(imageDirectory,{recursive:true});
const svgFile=path.join(imageDirectory,'support-atlas-brain.svg');
await fs.writeFile(svgFile,publicSvg);
const result={svg:svgFile};
if(renderPng) {
  const require=createRequire(import.meta.url);
  const sharp=require(modulePath?path.resolve(modulePath):'sharp');
  const pngFile=path.join(imageDirectory,'support-atlas-brain.png');
  await sharp(Buffer.from(publicSvg)).png().toFile(pngFile);
  await fs.mkdir(path.join(ROOT,'runtime/previews'),{recursive:true});
  await fs.copyFile(pngFile,path.join(ROOT,'runtime/previews/Wissensgehirn.png'));
  result.png=pngFile;
}
console.log(JSON.stringify(result,null,2));
