import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { JetModel } from './JetModel'

function Dust({ count = 420 }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 46
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24
      arr[i * 3 + 2] = (Math.random() - 0.5) * 40
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.008
    ref.current.position.z += delta * 0.35
    if (ref.current.position.z > 8) ref.current.position.z = 0
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8fb7ff"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function CloudBanks() {
  // "nuvens" cinematográficas: planos aditivos suaves gerados por canvas
  const texture = useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')
    const grad = ctx.createRadialGradient(
      size / 2, size / 2, 0,
      size / 2, size / 2, size / 2
    )
    grad.addColorStop(0, 'rgba(126, 152, 200, 0.45)')
    grad.addColorStop(0.5, 'rgba(80, 100, 140, 0.16)')
    grad.addColorStop(1, 'rgba(60, 80, 120, 0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    return tex
  }, [])

  const banks = useMemo(
    () =>
      Array.from({ length: 14 }, () => ({
        pos: [
          (Math.random() - 0.5) * 44,
          -4 - Math.random() * 5,
          -6 - Math.random() * 22,
        ],
        scale: 9 + Math.random() * 14,
        speed: 0.12 + Math.random() * 0.25,
        opacity: 0.16 + Math.random() * 0.2,
      })),
    []
  )

  const group = useRef()

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((m, i) => {
      m.position.x = banks[i].pos[0] + Math.sin(t * banks[i].speed + i) * 1.6
    })
  })

  return (
    <group ref={group}>
      {banks.map((b, i) => (
        <sprite key={i} position={b.pos} scale={[b.scale, b.scale * 0.42, 1]}>
          <spriteMaterial
            map={texture}
            transparent
            opacity={b.opacity}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  )
}

function HeroJet({ scrollRef }) {
  const jet = useRef()
  const pointer = useRef({ x: 0, y: 0 })

  useFrame((state, delta) => {
    if (!jet.current) return
    const t = state.clock.elapsedTime
    const p = scrollRef?.current ?? 0

    pointer.current.x = THREE.MathUtils.damp(
      pointer.current.x, state.pointer.x, 2.4, delta
    )
    pointer.current.y = THREE.MathUtils.damp(
      pointer.current.y, state.pointer.y, 2.4, delta
    )

    // flutuação + parallax do mouse + avanço suave conduzido pelo scroll
    jet.current.position.y = 0.4 + Math.sin(t * 0.7) * 0.18 - p * 2.0
    jet.current.position.x = pointer.current.x * 0.55
    jet.current.position.z = 1.2 + p * 5.0

    jet.current.rotation.z = -pointer.current.x * 0.16 + Math.sin(t * 0.5) * 0.03
    jet.current.rotation.x = -0.42 + pointer.current.y * 0.07 + p * 0.32
    jet.current.rotation.y = Math.PI + pointer.current.x * 0.08
  })

  // nariz para a câmera, atitude de subida leve
  return <JetModel ref={jet} scale={0.92} />
}

export default function HeroScene({ scrollRef }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.6, 8.4], fov: 38 }}
      gl={{ antialias: true, alpha: false }}
      style={{ background: '#050505' }}
    >
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#090d12', 9, 30]} />

      <ambientLight intensity={0.3} color="#4b5b78" />
      {/* céu/solo sutis para dar leitura de volume nas superfícies */}
      <hemisphereLight args={['#2c3a52', '#0a0e14', 0.55]} />
      {/* key fria vinda de cima — highlights ~15%, sombra dominante */}
      <directionalLight position={[3, 8, 4]} intensity={1.65} color="#cfdbf2" />
      {/* rim azul dramático por trás */}
      <directionalLight position={[-6, 2, -8]} intensity={5.5} color="#60a5fa" />
      <directionalLight position={[7, -2, -6]} intensity={2.4} color="#2e5aa8" />
      {/* preenchimento inferior muito sutil */}
      <directionalLight position={[0, -6, 3]} intensity={0.45} color="#1d2836" />

      <HeroJet scrollRef={scrollRef} />
      <CloudBanks />
      <Dust />
    </Canvas>
  )
}
