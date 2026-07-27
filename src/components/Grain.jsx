const NOISE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
  <filter id='n'>
    <feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>
    <feColorMatrix type='saturate' values='0'/>
  </filter>
  <rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/>
</svg>`

const NOISE_URL = `url("data:image/svg+xml,${NOISE_SVG.replace(/\n\s*/g, ' ').replace(/#/g, '%23')}")`

export default function Grain() {
  return (
    <>
      <div
        className="grain"
        style={{ backgroundImage: NOISE_URL, backgroundSize: '240px 240px' }}
      />
      <div className="vignette" />
    </>
  )
}
