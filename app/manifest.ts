import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Astraforge — Watch the Earth rise',
    short_name: 'Astraforge',
    description:
      'Explore the Solar System, the Milky Way, and the universe.',
    start_url: '/',
    display: 'standalone',
    background_color: '#05070c',
    theme_color: '#05070c',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
