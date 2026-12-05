import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Astraforge — Watch the Earth rise',
    short_name: 'Astraforge',
    description:
      'Astraforge is a concept for lunar expeditions: six to twenty-eight days, one view nobody forgets — the Earth rising over the Moon.',
    start_url: '/',
    display: 'standalone',
    background_color: '#05070c',
    theme_color: '#05070c',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
