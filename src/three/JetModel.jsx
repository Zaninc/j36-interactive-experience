import { useMemo, forwardRef } from 'react'
import * as THREE from 'three'

/*
 * Caça de sexta geração estilizado, 100% procedural (sem assets externos).
 * Planform "double-diamond" sem cauda, canopy baixa e três motores —
 * construído para ler como silhueta cinematográfica sob rim light.
 *
 * Convenção: nariz aponta para -Z, envergadura em X, "cima" em +Y.
 */

function buildAirframeGeometry() {
  const s = new THREE.Shape()

  // Metade direita do planform (x = envergadura, y = comprimento; nariz em +y)
  const pts = [
    [0.0, 5.4], // nariz
    [0.34, 4.2], // chine
    [1.0, 2.2],
    [4.5, -1.15], // bordo de ataque até a ponta
    [4.82, -1.75],
    [4.82, -2.35], // corda da ponta
    [3.1, -1.85], // bordo de fuga, primeiro dente
    [2.55, -2.1],
    [2.75, -3.15], // segundo dente (lambda)
    [1.1, -2.55],
    [0.62, -2.85],
    [0.0, -3.55], // centro traseiro
  ]

  s.moveTo(pts[0][0], pts[0][1])
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1])
  // espelha para a metade esquerda
  for (let i = pts.length - 2; i >= 0; i--) s.lineTo(-pts[i][0], pts[i][1])
  s.closePath()

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.22,
    bevelSize: 0.34,
    bevelOffset: -0.34,
    bevelSegments: 4,
    curveSegments: 8,
  })

  geo.center()
  // deita o planform: +y (nariz) -> -z
  geo.rotateX(-Math.PI / 2)
  geo.computeVertexNormals()
  return geo
}

function buildSpineGeometry() {
  // dorso central elevado (fuselagem), alongado sobre o eixo do avião
  const geo = new THREE.SphereGeometry(1, 24, 16)
  geo.scale(0.72, 0.34, 3.1)
  return geo
}

function buildCanopyGeometry() {
  const geo = new THREE.SphereGeometry(1, 24, 16)
  geo.scale(0.34, 0.2, 1.05)
  return geo
}

export const JetModel = forwardRef(function JetModel(
  { engineGlow = 1, color = '#1a2029', ...props },
  ref
) {
  const airframe = useMemo(buildAirframeGeometry, [])
  const spine = useMemo(buildSpineGeometry, [])
  const canopy = useMemo(buildCanopyGeometry, [])

  const bodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        metalness: 0.8,
        roughness: 0.34,
        envMapIntensity: 1.2,
      }),
    [color]
  )

  const canopyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0a0f16',
        metalness: 1,
        roughness: 0.12,
      }),
    []
  )

  const nozzleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1e24',
        metalness: 0.9,
        roughness: 0.3,
      }),
    []
  )

  const flameMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#7fb2ff'),
        transparent: true,
        opacity: 0.9 * engineGlow,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [engineGlow]
  )

  const nozzles = [-0.85, 0, 0.85]

  return (
    <group ref={ref} {...props}>
      <mesh geometry={airframe} material={bodyMat} />
      <mesh geometry={spine} material={bodyMat} position={[0, 0.16, 0.3]} />
      <mesh geometry={canopy} material={canopyMat} position={[0, 0.34, -1.9]} />

      {nozzles.map((x, i) => (
        <group key={i} position={[x, 0.14, 2.95]}>
          <mesh material={nozzleMat} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.24, 0.5, 20, 1, true]} />
          </mesh>
          {engineGlow > 0 && (
            <>
              <mesh material={flameMat} position={[0, 0, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.21, 20]} />
              </mesh>
              <mesh material={flameMat} position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
                <coneGeometry args={[0.17, 0.9, 16, 1, true]} />
              </mesh>
            </>
          )}
        </group>
      ))}

      {engineGlow > 0 && (
        <pointLight
          position={[0, 0.2, 3.6]}
          color="#6ea8ff"
          intensity={4.5 * engineGlow}
          distance={7}
          decay={2}
        />
      )}

      {/* luzes de navegação nas pontas das asas */}
      <mesh position={[-4.7, 0.02, 1.45]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#ff5a5a" />
      </mesh>
      <mesh position={[4.7, 0.02, 1.45]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#42ff8e" />
      </mesh>
    </group>
  )
})

export function JetWireframe(props) {
  const airframe = useMemo(buildAirframeGeometry, [])
  const edges = useMemo(
    () => new THREE.EdgesGeometry(airframe, 12),
    [airframe]
  )

  return (
    <group {...props}>
      <mesh geometry={airframe}>
        <meshBasicMaterial color="#0a0f16" transparent opacity={0.55} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.65} />
      </lineSegments>
    </group>
  )
}
