import { Site } from '@/components/site'

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/layers/d/sky.webp" media="(min-width: 768px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/layers/m/sky.webp" media="(max-width: 767px)" fetchPriority="high" />
      <Site />
    </>
  )
}
