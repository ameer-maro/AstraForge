'use client';

import {useEffect, useRef, useState} from 'react';
import {PlanetDetail} from '@/components/planet-detail';
import {planets} from '@/lib/content';
import {useReducedMotion} from '@/hooks/use-reduced-motion';

/** Same pinned model stage; planetary orbits replace the flight path. */
export function SolarSystem() {
  const [selected, setSelected] = useState(2);
  const [detail,setDetail]=useState<number|null>(null);
  const choose=(i:number)=>{setSelected(i);setDetail(i);};
  const [paused, setPaused] = useState(false);
  const nodes = useRef<(SVGGElement | null)[]>([]);
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (paused || reduced) return;
    let frame = 0, last = 0, elapsed = 0;
    const tick = (time: number) => {
      const rect = root.current?.getBoundingClientRect();
      if (rect && rect.top < innerHeight && rect.bottom > 0) {
        elapsed += last ? Math.min(time - last, 50) : 0;
        nodes.current.forEach((node, i) => {
          const angle = i * 0.8 + elapsed / (9000 * Math.sqrt(planets[i].year));
          const r = 60 + i * 50;
          node?.setAttribute('transform', `translate(${600 + Math.cos(angle) * r} ${300 + Math.sin(angle) * r * 0.57})`);
        });
      }
      last = time;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, reduced]);
  const planet = planets[selected];
  return (
    <section ref={root} id="solar-system" aria-labelledby="solar-title" className="relative bg-void" style={{height: '380svh'}}>
      <div className="sticky top-0 flex h-screen-s flex-col overflow-hidden px-4 pt-20 pb-8 sm:px-6 md:px-[6vw] md:pt-24">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div><p className="font-mono text-label text-earth uppercase">Solar System</p><h2 id="solar-title" className="mt-3 max-w-[20ch] font-display text-display text-white">Eight worlds. One star.</h2></div>
          <button onClick={() => setPaused(!paused)} aria-pressed={paused} className="min-h-11 self-start font-mono text-label text-regolith/60 uppercase">{paused ? 'Play orbits' : 'Pause orbits'}</button>
        </div>
        <div className="relative flex min-h-0 flex-1 items-center">
          <svg viewBox="0 0 1200 600" className="h-auto max-h-full w-full" role="group" aria-label="Interactive Solar System model. Sizes and orbital spacing are illustrative.">
            <defs><radialGradient id="sun"><stop stopColor="#fff"/><stop offset=".65" stopColor="#f2e6c9"/><stop offset="1" stopColor="#f2e6c9" stopOpacity="0"/></radialGradient></defs>
            {Array.from({length:70},(_,i)=><circle key={i} cx={(i*173)%1200} cy={(i*97)%600} r=".8" fill="white" opacity=".25"/>)}
            <circle cx="600" cy="300" r="42" fill="url(#sun)"/><text x="600" y="356" textAnchor="middle" fill="#8b909b" fontSize="13">SUN</text>
            {planets.map((p,i)=> {
              const r=60+i*50, angle=i*.8;
              return <g key={p.name}>
                <ellipse cx="600" cy="300" rx={r} ry={r*.57} fill="none" stroke={selected===i ? '#6fb6ff' : '#fff'} strokeOpacity={selected===i ? .45 : .1}/>
                <g ref={el=>{nodes.current[i]=el;}} transform={`translate(${600+Math.cos(angle)*r} ${300+Math.sin(angle)*r*.57})`} role="button" tabIndex={0} aria-label={`Explore ${p.name}`} aria-pressed={selected===i} onClick={()=>choose(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(i);}}} className="cursor-pointer">
                  <circle r={Math.max(23,p.radius+7)} fill="transparent"/>
                  {selected===i && <circle r={p.radius+6} fill="none" stroke="#6fb6ff"/>}
                  <defs><clipPath id={`planet-${i}`}><circle r={p.radius}/></clipPath><radialGradient id={`shade-${i}`} cx="28%" cy="28%"><stop offset="0" stopColor="white" stopOpacity=".12"/><stop offset=".55" stopColor="black" stopOpacity=".1"/><stop offset="1" stopColor="black" stopOpacity=".85"/></radialGradient></defs><image href={`/planets/${p.name.toLowerCase()}.jpg`} x={-p.radius} y={-p.radius} width={p.radius*2} height={p.radius*2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#planet-${i})`}/><circle r={p.radius} fill={`url(#shade-${i})`}/>
                  <ellipse cx={p.radius*.3} rx={p.radius*.65} ry={p.radius} fill="#05070c" opacity=".35"/>
                  {i===5 && <ellipse rx="31" ry="8" fill="none" stroke="#f2e6c9" strokeWidth="3" transform="rotate(-25)"/>}
                </g>
              </g>;
            })}
          </svg>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 pb-4">{planets.map((p,i)=><button key={p.name} onClick={()=>choose(i)} aria-pressed={selected===i} className={`min-h-9 font-mono text-label uppercase ${selected===i?'text-earth':'text-regolith/60'}`}>{p.name}</button>)}</div>
        <div className="grid gap-4 border-t border-white/10 pt-5 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-10">
          <p className="font-mono text-label text-earth uppercase">{planet.distance} AU · {planet.size} km diameter</p>
          <div key={selected} className="motion-safe:animate-[leg-in_0.6s_ease-out]" aria-live="polite"><h3 className="font-display text-[1.125rem] text-white uppercase">{planet.name}</h3><p className="mt-1.5 max-w-[40rem] text-body text-regolith/70">{planet.body}</p></div>
          <p className="font-mono text-label text-regolith/50 uppercase">Model not to scale</p>
        </div>
      </div>
      {detail!==null && <PlanetDetail index={detail} close={()=>setDetail(null)}/>}
    </section>
  );
}
