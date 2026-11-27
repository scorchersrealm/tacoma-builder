import { useMemo } from 'react'
import { wheelColors, rubberMat, plasticMat } from './materials'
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
}: {
  position: [number, number, number]
  color: string
  beadlock: boolean
}) {
  const spokes = useMemo(() => Array.from({ length: 6 }, (_, i) => i), [])

  return (
    <group position={position}>
      {/* Tire — torus hole along Z (axle) */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[0.4, 0.16, 14, 28]} />
        <meshStandardMaterial {...rubberMat} />
      </mesh>
      {/* Rim barrel — cylinder along Z */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.2, 28]} />
        <meshStandardMaterial color={color} metalness={0.72} roughness={0.32} />
      </mesh>
      {/* Outer face disc */}
      <mesh position={[0, 0, 0.1]} castShadow>
        <circleGeometry args={[0.26, 28]} />
        <meshStandardMaterial color={color} metalness={0.72} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0, -0.1]} rotation={[0, Math.PI, 0]} castShadow>
        <circleGeometry args={[0.26, 28]} />
        <meshStandardMaterial color={color} metalness={0.72} roughness={0.32} />
      </mesh>
      {/* Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.22, 14]} />
        <meshStandardMaterial {...plasticMat} />
      </mesh>
      {/* Spokes on outer face */}
      {spokes.map((i) => {
        const a = (i / 6) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0.11]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.2, 0.05, 0.03]} />
            <meshStandardMaterial color={color} metalness={0.7} roughness={0.35} />
          </mesh>
        )
      })}
      {beadlock && (
        <mesh position={[0, 0, 0.12]}>
          <torusGeometry args={[0.28, 0.03, 8, 24]} />
          <meshStandardMaterial color="#2A2C2E" metalness={0.4} roughness={0.6} />
        </mesh>
      )}
    </group>
  )
}

export function Wheels({ style, onPartClick, onPartHover, highlighted }: Props) {
  const color = wheelColors[style] ?? wheelColors.stock
  const beadlock = style === 'beadlock'
  const positions: [number, number, number][] = [
    [-1.55, 0.42, 0.95],
    [-1.55, 0.42, -0.95],
    [1.85, 0.42, 0.95],
    [1.85, 0.42, -0.95],
  ]

  const handle = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    onPartClick('wheels')
  }

  return (
    <group
      onClick={handle}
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
      {positions.map((p, i) => (
        <Wheel key={i} position={p} color={color} beadlock={beadlock} />
      ))}
      {highlighted &&
        positions.map((p, i) => (
          <mesh key={`h-${i}`} position={p}>
            <sphereGeometry args={[0.55, 16, 16]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.08} depthWrite={false} />
          </mesh>
        ))}
    </group>
  )
}
