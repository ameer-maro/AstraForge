'use client';

import {useState} from 'react';

const facts = [
  ['4.54 billion', 'years old'],
  ['12,742 km', 'diameter'],
  ['71%', 'covered by water'],
  ['1', 'known home for life'],
];

export function OurPlanet() {
  const [turning, setTurning] = useState(true);
  return <section id="our-planet" aria-labelledby="our-planet-title" className="relative overflow-hidden bg-void px-5 py-24 sm:px-8 md:px-[6vw]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(48,99,151,.22),transparent_48%)]" />
    <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
      <div><p className="font-mono text-label text-earth uppercase">Our planet</p><h2 id="our-planet-title" className="mt-3 font-display text-display text-white">The world beneath our feet.</h2><p className="mt-6 max-w-xl text-body leading-relaxed text-regolith/75">Earth is a rocky world with liquid oceans, a protective atmosphere, and life in extraordinary variety. Turn the globe in your mind: every coast, cloud, and continent is part of one connected home.</p><div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/10 pt-6">{facts.map(([value,label])=><div key={label}><p className="font-display text-lg text-white">{value}</p><p className="mt-1 font-mono text-label uppercase text-regolith/60">{label}</p></div>)}</div><p className="mt-8 max-w-lg text-sm leading-relaxed text-regolith/65">Earth orbits the Sun once every 365 days. Its tilted axis gives us seasons, while the atmosphere helps hold warmth and shields life from much of the Sun’s harmful radiation.</p></div>
      <div className="flex flex-col items-center justify-center"><div role="img" aria-label="Rotating textured model of Earth" className={`planet-sphere aspect-square w-[min(70vw,28rem)] max-w-full border border-white/10 shadow-[inset_-38px_-15px_50px_#000,0_0_90px_#6fb6ff35] ${turning?'':'[animation-play-state:paused]'}`} style={{backgroundImage:"url('/planets/earth.jpg')"}}/><p className="mt-6 font-mono text-label text-regolith/55 uppercase">Earth · surface texture model</p><button type="button" onClick={()=>setTurning(value=>!value)} aria-pressed={!turning} className="mt-2 min-h-11 font-mono text-label text-earth uppercase">{turning?'Pause rotation':'Rotate globe'}</button></div>
    </div>
  </section>;
}
