'use client';

import {useEffect} from 'react';
import {Footer, Header} from '@/components/sections/chrome';
import {Earthrise} from '@/components/sections/earthrise';
import {FieldNotes} from '@/components/sections/field-notes';
import {Universe} from '@/components/sections/universe';
import {Explorer} from '@/components/sections/explorer';
import {SpaceGuide} from '@/components/space-guide';
import {SolarSystem} from '@/components/sections/solar-system';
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
        <FieldNotes />
        <SolarSystem />
        <Universe />
        <Explorer />
      </main>
      <Footer />
      <SpaceGuide />
    </>
  );
}
