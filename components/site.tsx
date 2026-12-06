'use client';

import {useEffect, useState} from 'react';
import {ExploreDialog} from '@/components/explore-dialog';
import {Footer, Header} from '@/components/sections/chrome';
import {Earthrise} from '@/components/sections/earthrise';
import {FieldNotes} from '@/components/sections/field-notes';
import {Universe} from '@/components/sections/universe';
import {Explorer} from '@/components/sections/explorer';
import {SpaceGuide} from '@/components/space-guide';
import {SolarSystem} from '@/components/sections/solar-system';
import {OurPlanet} from '@/components/sections/our-planet';
import {CustomizePlanet} from '@/components/sections/customize-planet';
import {useReducedMotion} from '@/hooks/use-reduced-motion';
import {startScroll} from '@/lib/scroll';

export function Site() {
  const [signInOpen,setSignInOpen] = useState(false);
  useEffect(() => {
    const open = () => setSignInOpen(true);
    window.addEventListener('astraforge:sign-in',open);
    if (window.location.hash === '#explorer') {setSignInOpen(true);history.replaceState(null,'',window.location.pathname);}
    return () => window.removeEventListener('astraforge:sign-in',open);
  }, []);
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
        <OurPlanet />
        <Universe />
        <CustomizePlanet />
      </main>
      <Footer />
      <SpaceGuide />
      {signInOpen && <ExploreDialog title="Explorer access" close={()=>setSignInOpen(false)}><Explorer onGuest={()=>setSignInOpen(false)}/></ExploreDialog>}
    </>
  );
}
