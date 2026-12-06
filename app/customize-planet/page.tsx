import type {Metadata} from 'next';
import {CustomizePlanet} from '@/components/sections/customize-planet';

export const metadata: Metadata = {
  title: 'Customize Your Planet | AstraForge',
  description: 'Create a planet, draw its map, and choose its story.',
};

export default function CustomizePlanetPage() {
  return <main className="min-h-screen bg-void pt-16 text-regolith">
    <nav aria-label="Back to AstraForge" className="px-5 py-5 sm:px-8 md:px-[6vw]"><a href="/" className="font-mono text-label text-earth uppercase">← Back to AstraForge</a></nav>
    <CustomizePlanet />
  </main>;
}
