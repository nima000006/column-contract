import { build } from 'esbuild';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
const script=(await build({entryPoints:['app.tsx'],bundle:true,minify:true,write:false,define:{'process.env.NODE_ENV':'"production"'}})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const css=await readFile('style.css','utf8');
await mkdir('dist',{recursive:true});
await writeFile('dist/Column-Contract.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src blob:; connect-src \'none\'"><title>Column Contract</title><style>'+css+'</style><div id="root"></div><script>'+script+'</script></html>');
