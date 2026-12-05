'use client';

import {useEffect} from 'react';
import {Footer, Header} from '@/components/sections/chrome';
import {Earthrise} from '@/components/sections/earthrise';
import {MissionLog} from '@/components/sections/mission-log';
import {Missions} from '@/components/sections/missions';
import {Reserve} from '@/components/sections/reserve';
import {Trajectory} from '@/components/sections/trajectory';
import {useReducedMotion} from '@/hooks/use-reduced-motion';
import {startScroll} from '@/lib/scroll';

export function Site() {
  const reduced = useReducedMotion();

  // The pinned stages depend on scroll position; always start at the top.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => startScroll(reduced), [reduced]);

  return (
    <>
      <Header />
      <main>
        <Earthrise />
        <MissionLog />
        <Trajectory />
        <Missions />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
