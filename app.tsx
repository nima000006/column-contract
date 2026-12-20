import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { compare, exportTS, validate, type Column } from './contract.ts';
const sample: Column[] = [{id:'student',label:'دانشجو',field:'studentName'},{id:'room',label:'اتاق',field:'roomNumber'},{id:'state',label:'وضعیت',field:'status'}];
const example: Record<string,string> = {studentName:'نیلوفر احمدی',roomNumber:'۲۱۱',status:'تأیید شده'};
function Editor({name,rows,set,dir}:{name:string;rows:Column[];set:(r:Column[])=>void;dir:'rtl'|'ltr'}) {
  const update=(i:number,k:keyof Column,value:string)=>set(rows.map((r,j)=>i===j?{...r,[k]:value}:r));
  const move=(i:number,step:number)=>{const a=[...rows];[a[i],a[i+step]]=[a[i+step],a[i]];set(a)};
  const add=()=>{let n=1;while(rows.some(c=>c.id==='column-'+n))n++;set([...rows,{id:'column-'+n,label:'New column',field:'newField'}])};
  return <section><h2>Table {name}</h2><p className="sub">Logical start to end</p>
  <div className="editor">{rows.map((r,i)=><fieldset key={i}><legend>Column {i+1}</legend>
    {([['id','Stable ID'],['label','Label'],['field','API field']] as const).map(([k,label])=><label key={k}>{label}<input aria-label={name+' '+label+' '+(i+1)} dir={k==='label'?'auto':'ltr'} value={r[k]} onChange={e=>update(i,k,e.target.value)}/></label>)}
    <div className="actions"><button aria-label={name+' Move column '+(i+1)+' earlier'} disabled={!i} onClick={()=>move(i,-1)}>↑</button><button aria-label={name+' Move column '+(i+1)+' later'} disabled={i===rows.length-1} onClick={()=>move(i,1)}>↓</button><button aria-label={name+' Remove column '+(i+1)} onClick={()=>set(rows.filter((_,j)=>i!==j))}>×</button></div>
  </fieldset>)}</div><button onClick={add}>Add column to {name}</button>
  <div className="table"><table dir={dir} aria-label={'Preview '+name}><thead><tr>{rows.map((r,i)=><th key={i} scope="col" dir="auto">{r.label}<small dir="ltr">{r.field}</small></th>)}</tr></thead><tbody><tr>{rows.map((r,i)=><td key={i} dir="auto">{example[r.field] ?? '—'}</td>)}</tr></tbody></table></div></section>;
}
function App() {
  const [a,A]=useState(sample), [b,B]=useState([...sample].reverse());
  const [dir,D]=useState<'rtl'|'ltr'>('rtl');
  const [file,F]=useState<File|null>(null), [url,U]=useState(''), [notice,N]=useState('');
  useEffect(()=>{if(!file){U('');return} const ref=URL.createObjectURL(file);U(ref);return()=>URL.revokeObjectURL(ref)},[file]);
  const valid=validate(a)&&validate(b), result=valid?compare(a,b):null, output=valid?exportTS(a,b):'';
  function download(){const href=URL.createObjectURL(new Blob([output],{type:'text/plain;charset=utf-8'}));const el=document.createElement('a');el.href=href;el.download='column-contract.ts';el.click();setTimeout(()=>URL.revokeObjectURL(href),1000)}
  async function copy(){try{await navigator.clipboard.writeText(output);N('Copied TypeScript.')}catch{document.querySelector<HTMLTextAreaElement>('#output')?.select();N('TypeScript selected. Press Ctrl+C or Command+C.')}}
  return <main><header><span>TABLE DESIGN · OFFLINE LAB</span><h1>Column Contract</h1><p>Change how a table reads without changing what its API fields mean.</p></header>
  <section className="controls"><div><h2>Preview direction</h2><p className="sub">Direction changes the visual start edge, not the exported models.</p><div className="actions">{(['rtl','ltr'] as const).map(pair=><button key={pair} aria-pressed={dir===pair} onClick={()=>D(pair)}>{pair.toUpperCase()}</button>)}</div></div>
  <div><h2>Design reference <small>optional</small></h2><label>Choose a local screenshot<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const f=e.target.files?.[0];F(f&&/^image\/(png|jpeg|webp)$/.test(f.type)?f:null)}}/></label><p className="sub">Preview only. No OCR, saving or upload.</p>{url&&<img src={url} alt="Local design reference"/>}</div></section>
  <div className="panels"><Editor name="A" rows={a} set={A} dir={dir}/><Editor name="B" rows={b} set={B} dir={dir}/></div>
  <section className="export"><h2>Compare and export</h2><div className="result" role="status">{!result?<strong>Use unique, nonempty IDs and fill all labels and API fields in both tables.</strong>:<><strong>{result.differences.length?'API mapping differs':'Same API mapping'}</strong><p>{result.sameOrder?'Same logical order':'Different logical order'}</p>{result.differences.length>0&&<ul>{result.differences.map(x=><li key={x}>{x}</li>)}</ul>}</>}</div><div className="actions"><button disabled={!valid} onClick={download}>Download TypeScript</button><button disabled={!valid} onClick={copy}>Copy TypeScript</button></div><p role="status">{notice}</p><label htmlFor="output">TypeScript output</label><textarea id="output" readOnly value={output} rows={8}/></section></main>
}
createRoot(document.getElementById('root')!).render(<App/>);
