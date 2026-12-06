'use client';
import {useEffect,useState} from 'react';
export function SpaceAvatar({compact=false,name='Explorer'}:{compact?:boolean;name?:string}){
 const [avatar,setAvatar]=useState('🧑‍🚀');
 useEffect(()=>{const sync=()=>{try{setAvatar(localStorage.getItem('astraforge-avatar')||'🧑‍🚀');}catch{}};sync();window.addEventListener('astraforge:avatar-changed',sync);window.addEventListener('storage',sync);return()=>{window.removeEventListener('astraforge:avatar-changed',sync);window.removeEventListener('storage',sync);};},[]);
 if (compact) return <div className="flex min-w-0 items-center gap-2"><span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-earth/15 text-xl ring-1 ring-earth/50">{avatar}</span><span className="truncate font-display text-xs text-white">{name}</span></div>;
 return <fieldset className="mb-6 rounded-lg border border-white/10 p-4"><legend className="px-2 font-mono text-label text-earth uppercase">Choose your space avatar</legend><div className="flex flex-wrap gap-3">{['🧑‍🚀','👽','🤖','🪐','🌌','🚀'].map((a,i)=><button type="button" key={a} aria-label={['Astronaut','Alien','Robot','Saturn','Galaxy','Rocket'][i]} aria-pressed={avatar===a} onClick={()=>{setAvatar(a);try{localStorage.setItem('astraforge-avatar',a);window.dispatchEvent(new Event('astraforge:avatar-changed'));}catch{}}} className={`size-12 rounded-full text-2xl ${avatar===a?'bg-earth/20 ring-2 ring-earth':'bg-white/5'}`}>{a}</button>)}</div><p className="mt-3 text-xs text-dust">Your avatar is remembered on this device.</p></fieldset>;
}
