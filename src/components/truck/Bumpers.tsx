import type { ThreeEvent } from '@react-three/fiber'
import type { CategoryId } from '../../data/catalog'
import { bodyMat, steelMat as sm, plasticMat as pm, chromeMat } from './materials'

interface Props {
  front: string
  rear: string
  onPartClick: (id: CategoryId) => void
  onPartHover: (id: CategoryId | null) => void
  frontHighlighted: boolean
  rearHighlighted: boolean
}

export function Bumpers({
  front,
  rear,
  onPartClick,
  onPartHover,
  frontHighlighted,
  rearHighlighted,
}: Props) {
  const click =
    (id: CategoryId) => (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation()
      onPartClick(id)
    }

  const hover =
    (id: CategoryId) => (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation()
      onPartHover(id)
      document.body.style.cursor = 'pointer'
    }

  const unhover = () => {
    onPartHover(null)
    document.body.style.cursor = 'auto'
  }

  return (
    <group>
      <group
        onClick={click('frontBumper')}
        onPointerOver={hover('frontBumper')}
        onPointerOut={unhover}
      >
        {front === 'stock' && <FrontStock />}
        {front === 'steel' && <FrontSteel />}
        {front === 'hybrid' && <FrontHybrid />}
        {frontHighlighted && (
          <mesh position={[-2.55, 0.45, 0]}>
            <boxGeometry args={[0.7, 0.7, 2.0]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.12} depthWrite={false} />
          </mesh>
        )}
      </group>

      <group
        onClick={click('rearBumper')}
        onPointerOver={hover('rearBumper')}
        onPointerOut={unhover}
      >
        {rear === 'stock' && <RearStock />}
        {rear === 'steel' && <RearSteel />}
        {rear === 'swingout' && <RearSwingOut />}
        {rearHighlighted && (
          <mesh position={[2.75, 0.5, 0]}>
            <boxGeometry args={[0.8, 0.8, 2.0]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.12} depthWrite={false} />
          </mesh>
        )}
      </group>
    </group>
  )
}

function FrontStock() {
  return (
    <group position={[-2.45, 0.4, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.35, 0.35, 1.85]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      <mesh position={[0.05, -0.22, 0]}>
        <boxGeometry args={[0.3, 0.12, 1.7]} />
        <meshStandardMaterial {...pm} />
      </mesh>
      {/* Fog light housings */}
      {[-0.65, 0.65].map((z) => (
        <mesh key={z} position={[-0.1, 0.02, z]}>
          <boxGeometry args={[0.12, 0.12, 0.28]} />
          <meshStandardMaterial {...pm} />
        </mesh>
      ))}
    </group>
  )
}

function FrontSteel() {
  return (
    <group position={[-2.5, 0.4, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.4, 0.45, 1.95]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      {/* Winch plate */}
      <mesh position={[-0.05, 0.05, 0]}>
        <boxGeometry args={[0.2, 0.22, 0.55]} />
        <meshStandardMaterial color="#2A2C2E" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* D-rings */}
      {[-0.7, 0.7].map((z) => (
        <mesh key={z} position={[-0.22, -0.05, z]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.06, 0.015, 8, 16]} />
          <meshStandardMaterial {...chromeMat} />
        </mesh>
      ))}
      {/* Bull bar stubs */}
      {[-0.45, 0.45].map((z) => (
        <mesh key={`b-${z}`} position={[-0.15, 0.35, z]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.35, 10]} />
          <meshStandardMaterial {...sm} />
        </mesh>
      ))}
      <mesh position={[-0.15, 0.52, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.95, 10]} />
        <meshStandardMaterial {...sm} />
      </mesh>
    </group>
  )
}

function FrontHybrid() {
  return (
    <group position={[-2.45, 0.4, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.35, 0.32, 1.85]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      <mesh position={[0, -0.28, 0]} castShadow>
        <boxGeometry args={[0.38, 0.18, 1.9]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      {[-0.75, 0.75].map((z) => (
        <mesh key={z} position={[-0.18, -0.28, z]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.05, 0.012, 8, 16]} />
          <meshStandardMaterial {...chromeMat} />
        </mesh>
      ))}
    </group>
  )
}

function RearStock() {
  return (
    <group position={[2.65, 0.42, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.3, 0.28, 1.85]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Hitch */}
      <mesh position={[0.2, -0.05, 0]}>
        <boxGeometry args={[0.25, 0.1, 0.18]} />
        <meshStandardMaterial {...sm} />
      </mesh>
    </group>
  )
}

function RearSteel() {
  return (
    <group position={[2.7, 0.4, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.4, 0.35, 1.95]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      {/* Steps */}
      {[-0.55, 0.55].map((z) => (
        <mesh key={z} position={[0.15, -0.05, z]} castShadow>
          <boxGeometry args={[0.25, 0.06, 0.35]} />
          <meshStandardMaterial color="#3A3D40" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0.25, -0.05, 0]}>
        <boxGeometry args={[0.3, 0.1, 0.18]} />
        <meshStandardMaterial {...sm} />
      </mesh>
    </group>
  )
}

function RearSwingOut() {
  return (
    <group position={[2.7, 0.45, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.35, 0.32, 1.9]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      {/* Swing arm + spare */}
      <group position={[0.35, 0.35, -0.55]}>
        <mesh castShadow>
          <boxGeometry args={[0.08, 0.08, 0.7]} />
          <meshStandardMaterial {...sm} />
        </mesh>
        <mesh position={[0.15, 0.15, -0.25]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.38, 0.14, 12, 28]} />
          <meshStandardMaterial color="#222426" roughness={0.9} />
        </mesh>
        <mesh position={[0.15, 0.15, -0.25]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 24]} />
          <meshStandardMaterial color="#1C1E20" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
      {/* Jerry mounts on bumper */}
      {[0.4, 0.65].map((z) => (
        <mesh key={z} position={[0.2, 0.25, z]} castShadow>
          <boxGeometry args={[0.18, 0.35, 0.15]} />
          <meshStandardMaterial color="#3D6B4F" roughness={0.65} />
        </mesh>
      ))}
    </group>
  )
}
