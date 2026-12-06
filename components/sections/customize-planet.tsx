'use client';

import {useEffect, useRef, useState, type PointerEvent} from 'react';

export function CustomizePlanet() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [name,setName] = useState('New World');
  const [story,setStory] = useState('A world waiting to be discovered.');
  const [population,setPopulation] = useState('1000000');
  const [ocean,setOcean] = useState('#173f75');
  const [land,setLand] = useState('#8ecb8a');
  const [texture,setTexture] = useState('');
  const [tool,setTool] = useState<'land'|'ocean'>('land');

  useEffect(() => {
    const saved = localStorage.getItem('astraforge-custom-planet');
    if (saved) {try {const value=JSON.parse(saved); setName(value.name||'New World'); setStory(value.story||''); setPopulation(value.population||'0'); setOcean(value.ocean||'#173f75'); setLand(value.land||'#8ecb8a'); setTexture(value.texture||'');} catch {}}
  }, []);
  useEffect(() => {
    const image = canvas.current;
    if (!image) return;
    const context = image.getContext('2d');
    if (!context) return;
    if (!texture) {context.fillStyle=ocean; context.fillRect(0,0,image.width,image.height); return;}
    const picture = new Image();
    picture.onload=()=>context.drawImage(picture,0,0,image.width,image.height);
    picture.src=texture;
  }, [texture,ocean]);

  function point(event: PointerEvent<HTMLCanvasElement>) {
    const image=canvas.current!;
    const rect=image.getBoundingClientRect();
    return {x:(event.clientX-rect.left)*image.width/rect.width,y:(event.clientY-rect.top)*image.height/rect.height};
  }
  function start(event: PointerEvent<HTMLCanvasElement>) {
    drawing.current=true; event.currentTarget.setPointerCapture(event.pointerId);
    const context=canvas.current!.getContext('2d')!; const position=point(event);
    context.beginPath();context.moveTo(position.x,position.y);context.lineTo(position.x+.01,position.y+.01);
    context.lineCap='round';context.lineJoin='round';context.lineWidth=22;context.strokeStyle=tool==='land'?land:ocean;context.stroke();
  }
  function move(event: PointerEvent<HTMLCanvasElement>) {
    if(!drawing.current) return;
    const context=canvas.current!.getContext('2d')!;const position=point(event);
    context.lineTo(position.x,position.y);context.stroke();
  }
  function end() {if(!drawing.current)return;drawing.current=false;setTexture(canvas.current!.toDataURL('image/png'));}
  function clear() {const image=canvas.current!;const context=image.getContext('2d')!;context.fillStyle=ocean;context.fillRect(0,0,image.width,image.height);setTexture(image.toDataURL('image/png'));}
  function save() {localStorage.setItem('astraforge-custom-planet',JSON.stringify({name,story,population,ocean,land,texture:canvas.current?.toDataURL('image/png')}));}

  return <section id="customize-planet" aria-labelledby="customize-title" className="relative border-t border-white/10 bg-void-2 px-5 py-24 sm:px-8 md:px-[6vw]">
    <div className="mx-auto max-w-6xl"><p className="font-mono text-label text-earth uppercase">Create a world</p><h2 id="customize-title" className="mt-3 font-display text-display text-white">Customize your planet.</h2><p className="mt-5 max-w-2xl text-body text-regolith/70">Give your world a name and a story. Pick its colors, draw continents on the map, and choose who lives there.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-5"><div className="grid gap-4 sm:grid-cols-2"><label className="font-mono text-label text-regolith uppercase">Planet name<input value={name} onChange={e=>setName(e.target.value)} maxLength={40} className="mt-2 w-full rounded bg-white/5 px-4 py-3 text-base text-white ring-1 ring-white/20"/></label><label className="font-mono text-label text-regolith uppercase">Population<input type="number" min="0" value={population} onChange={e=>setPopulation(e.target.value)} className="mt-2 w-full rounded bg-white/5 px-4 py-3 text-base text-white ring-1 ring-white/20"/></label></div><label className="block font-mono text-label text-regolith uppercase">Write about your planet<textarea value={story} onChange={e=>setStory(e.target.value)} maxLength={300} rows={3} className="mt-2 w-full rounded bg-white/5 px-4 py-3 text-base text-white ring-1 ring-white/20"/></label><div className="flex flex-wrap gap-6"><label className="font-mono text-label text-regolith uppercase">Ocean color <input type="color" value={ocean} onChange={e=>setOcean(e.target.value)} className="ml-2 h-10 w-12 align-middle"/></label><label className="font-mono text-label text-regolith uppercase">Land color <input type="color" value={land} onChange={e=>setLand(e.target.value)} className="ml-2 h-10 w-12 align-middle"/></label></div><div className="flex flex-wrap gap-3 font-mono text-label uppercase"><button type="button" onClick={()=>setTool('land')} aria-pressed={tool==='land'} className={`rounded border px-4 py-3 ${tool==='land'?'border-earth text-earth':'border-white/20 text-regolith'}`}>Draw land</button><button type="button" onClick={()=>setTool('ocean')} aria-pressed={tool==='ocean'} className={`rounded border px-4 py-3 ${tool==='ocean'?'border-earth text-earth':'border-white/20 text-regolith'}`}>Draw ocean</button><button type="button" onClick={clear} className="rounded border border-white/20 px-4 py-3 text-regolith">Clear map</button></div><div><p className="mb-2 font-mono text-label text-regolith uppercase">Draw your map below</p><canvas ref={canvas} width={600} height={300} aria-label="Planet map drawing surface" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} className="aspect-[2/1] w-full touch-none cursor-crosshair rounded-lg border border-white/20" style={{backgroundColor:ocean}}/></div><button type="button" onClick={save} className="rounded bg-white px-6 py-3 font-mono text-label text-void uppercase hover:bg-earth">Save on this device</button></div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[radial-gradient(circle,rgba(80,150,225,.12),transparent_65%)] p-8 text-center"><div role="img" aria-label={`Your planet ${name}`} className="planet-sphere aspect-square w-[min(65vw,20rem)] max-w-full" style={{backgroundColor:ocean,backgroundImage:texture?`url(${texture})`:undefined}}/><h3 className="mt-8 break-words font-display text-xl text-white">{name||'Unnamed planet'}</h3><p className="mt-3 font-mono text-label text-earth uppercase">Population · {Number(population||0).toLocaleString()}</p><p className="mt-4 max-w-sm whitespace-pre-wrap text-sm leading-relaxed text-regolith/75">{story}</p></div>
      </div>
    </div>
  </section>;
}
