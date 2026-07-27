import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { JetModel, JetWireframe } from './JetModel'

const lookAtOrigin = ({ camera }) => {
  camera.lookAt(0, 0, 0)
  camera.updateProjectionMatrix()
}

function SlowSpin({ children, speed = 0.1, tilt = 0 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * speed
    ref.current.rotation.x = tilt
  })
  return <group ref={ref}>{children}</group>
}

/* Vista técnica de topo — usada na seção 01 (Design) */
export function TopViewScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 11.5, 0.01], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={lookAtOrigin}
    >
      <ambientLight intensity={0.38} color="#54627e" />
      <hemisphereLight args={['#2c3a52', '#0a0e14', 0.5]} />
      <directionalLight position={[0, 10, 2]} intensity={1.7} color="#cfdbf2" />
      <directionalLight position={[-6, 3, -6]} intensity={2.9} color="#60a5fa" />

      <SlowSpin speed={0.07}>
        <JetModel engineGlow={0} scale={0.95} />
      </SlowSpin>
    </Canvas>
  )
}

/*
 * Seção 02 (Engenharia) — "peça de museu".
 * O avião gira sozinho, devagar, baseado apenas no tempo.
 * Nada externo (scroll, cards, hover) comanda essa rotação.
 */
function BlueprintRig() {
  const rig = useRef()
  const wire = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime

    if (rig.current) {
      rig.current.rotation.y += delta * 0.07 // rotação de museu
    }

    if (wire.current) {
      wire.current.children.forEach((child) => {
        if (child.material && child.type === 'LineSegments') {
          child.material.opacity = 0.32 + Math.sin(t * 1.4) * 0.14
        }
      })
    }
  })

  return (
    <group rotation={[0.62, 0, 0]} position={[0, 0.2, 0]}>
      <group ref={rig} rotation={[0, Math.PI - 0.9, 0]}>
        <JetModel engineGlow={0.4} color="#161c24" scale={0.88} />
        <group ref={wire} scale={1.004}>
          <JetWireframe scale={0.88} />
        </group>
      </group>
    </group>
  )
}

export function BlueprintScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.4, 9.6], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={lookAtOrigin}
    >
      <fog attach="fog" args={['#070a0e', 10, 26]} />
      <ambientLight intensity={0.32} color="#4b5b78" />
      <hemisphereLight args={['#2c3a52', '#0a0e14', 0.5]} />
      <directionalLight position={[4, 8, 5]} intensity={1.3} color="#cfdbf2" />
      <directionalLight position={[-7, 1, -7]} intensity={3.6} color="#60a5fa" />

      <BlueprintRig />

      <gridHelper
        args={[40, 40, '#16233c', '#0c1526']}
        position={[0, -3.2, 0]}
      />
    </Canvas>
  )
}

/* Frames estáticos da galeria — renderizam uma vez (frameloop demand) */
const GALLERY_RIGS = {
  front: {
    camera: { position: [0, 0.7, 7.6], fov: 36 },
    rotation: [-0.34, Math.PI, 0],
    glow: 1,
    rim: [-6, 2, -8],
  },
  top: {
    camera: { position: [0, 10.5, 2.4], fov: 36 },
    rotation: [0, 0.35, 0],
    glow: 0,
    rim: [-8, 4, -4],
  },
  side: {
    camera: { position: [8.6, 0.9, 2.6], fov: 34 },
    rotation: [0, -0.4, 0],
    glow: 1,
    rim: [-4, 3, -9],
  },
  hangar: {
    camera: { position: [4.6, 1.5, 6.8], fov: 38 },
    rotation: [0, 2.6, 0],
    glow: 0,
    rim: [-7, 5, -5],
  },
}

export function GalleryFrame({ variant = 'front' }) {
  const rig = GALLERY_RIGS[variant] ?? GALLERY_RIGS.front

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={rig.camera}
      gl={{ antialias: true, alpha: true }}
      onCreated={lookAtOrigin}
    >
      <fog attach="fog" args={['#090d12', 8, 24]} />
      <ambientLight intensity={0.28} color="#4b5b78" />
      <hemisphereLight args={['#2c3a52', '#0a0e14', 0.45]} />
      <directionalLight position={[3, 8, 4]} intensity={1.35} color="#cfdbf2" />
      <directionalLight position={rig.rim} intensity={4.4} color="#60a5fa" />
      <directionalLight position={[6, -2, -5]} intensity={1.5} color="#2e5aa8" />

      <group rotation={rig.rotation} position={[0, -0.2, 0]}>
        <JetModel engineGlow={rig.glow} scale={0.9} />
      </group>

      {variant === 'hangar' && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial
            color="#0d1219"
            metalness={0.6}
            roughness={0.35}
          />
        </mesh>
      )}
    </Canvas>
  )
}

/* Cena do hangar para a seção Journey */
function JourneyJet() {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = 2.45 + Math.sin(t * 0.18) * 0.06
  })
  return (
    <group ref={ref} position={[0, -0.75, 0]}>
      <JetModel engineGlow={0} scale={0.82} />
    </group>
  )
}

export function HangarScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [5.2, 1.6, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={lookAtOrigin}
    >
      <fog attach="fog" args={['#070a0e', 8, 22]} />
      <ambientLight intensity={0.24} color="#40506c" />
      <hemisphereLight args={['#26334a', '#0a0e14', 0.45]} />
      <directionalLight position={[-6, 6, -6]} intensity={3.4} color="#60a5fa" />
      <directionalLight position={[5, 7, 4]} intensity={0.95} color="#cfdbf2" />
      <pointLight position={[0, 4.5, 0]} intensity={3} color="#9fc0ff" distance={14} decay={2} />

      <JourneyJet />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#0d1219" metalness={0.7} roughness={0.3} />
      </mesh>
      <gridHelper args={[36, 24, '#131f33', '#0b1322']} position={[0, -1.54, 0]} />
    </Canvas>
  )
}
