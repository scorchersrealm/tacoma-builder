import { useMemo } from 'react'
import { wheelColors, rubberMat, plasticMat } from './materials'
import { D } from './dimensions'
import type { ThreeEvent } from '@react-three/fiber'
import type { CategoryId } from '../../data/catalog'

interface Props {
  style: string
  onPartClick: (id: CategoryId) => void
  onPartHover: (id: CategoryId | null) => void
  highlighted: boolean
}

function Wheel({
  position,
  color,
  beadlock,
  outward,
}: {
  position: [number, number, number]
  color: string
  beadlock: boolean
  /** +1 = face toward +Z (driver side), -1 toward -Z */
  outward: number
}) {
  const spokes = useMemo(() => Array.from({ length: 6 }, (_, i) => i), [])
  const faceZ = 0.12 * outward

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <torusGeometry args={[0.43, 0.175, 14, 32]} />
        <meshStandardMaterial {...rubberMat} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.24, 28]} />
        <meshStandardMaterial color={color} metalness={0.72} roughness={0.3} />
      </mesh>
      {/* Outer face toward outside of truck */}
      <mesh position={[0, 0, faceZ]} rotation={[0, outward > 0 ? 0 : Math.PI, 0]} castShadow>
        <circleGeometry args={[0.28, 28]} />
        <meshStandardMaterial color={color} metalness={0.72} roughness={0.3} />
      </mesh>
      {/* Inner face */}
      <mesh position={[0, 0, -faceZ]} rotation={[0, outward > 0 ? Math.PI : 0, 0]} castShadow>
        <circleGeometry args={[0.28, 28]} />
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.26, 16]} />
        <meshStandardMaterial {...plasticMat} />
      </mesh>
      <mesh position={[0, 0, faceZ + 0.01 * outward]}>
        <circleGeometry args={[0.075, 16]} />
        <meshStandardMaterial color="#C8CCD0" metalness={0.9} roughness={0.2} />
      </mesh>
      {spokes.map((i) => {
        const a = (i / 6) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.145, Math.sin(a) * 0.145, faceZ]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.24, 0.06, 0.04]} />
            <meshStandardMaterial color={color} metalness={0.7} roughness={0.32} />
          </mesh>
        )
      })}
      {beadlock && (
        <mesh position={[0, 0, faceZ + 0.02 * outward]}>
          <torusGeometry args={[0.31, 0.035, 8, 24]} />
          <meshStandardMaterial color="#2A2C2E" metalness={0.4} roughness={0.6} />
        </mesh>
      )}
    </group>
  )
}

export function Wheels({ style, onPartClick, onPartHover, highlighted }: Props) {
  const color = wheelColors[style] ?? wheelColors.stock
  const beadlock = style === 'beadlock'
  const positions: { p: [number, number, number]; outward: number }[] = [
    { p: [D.frontAxle, D.wheelY, D.track], outward: 1 },
    { p: [D.frontAxle, D.wheelY, -D.track], outward: -1 },
    { p: [D.rearAxle, D.wheelY, D.track], outward: 1 },
    { p: [D.rearAxle, D.wheelY, -D.track], outward: -1 },
  ]

  return (
    <group
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation()
        onPartClick('wheels')
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onPartHover('wheels')
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        onPartHover(null)
        document.body.style.cursor = 'auto'
      }}
    >
      {positions.map(({ p, outward }, i) => (
        <Wheel key={i} position={p} color={color} beadlock={beadlock} outward={outward} />
      ))}
      {highlighted &&
        positions.map(({ p }, i) => (
          <mesh key={`h-${i}`} position={p}>
            <sphereGeometry args={[0.58, 16, 16]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.08} depthWrite={false} />
          </mesh>
        ))}
    </group>
  )
}
