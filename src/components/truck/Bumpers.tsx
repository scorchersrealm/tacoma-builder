import type { ThreeEvent } from '@react-three/fiber'
import type { CategoryId } from '../../data/catalog'
import { bodyMat, steelMat as sm, plasticMat as pm, chromeMat } from './materials'
import { D } from './dimensions'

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
          <mesh position={[D.bumperFront + 0.15, 0.45, 0]}>
            <boxGeometry args={[0.7, 0.7, 2.05]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.1} depthWrite={false} />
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
          <mesh position={[D.bedRear + 0.35, 0.5, 0]}>
            <boxGeometry args={[0.8, 0.8, 2.0]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.1} depthWrite={false} />
          </mesh>
        )}
      </group>
    </group>
  )
}

function FrontStock() {
  return (
    <group position={[D.bumperFront + 0.12, 0.42, 0]}>
      {/* Body-color upper bumper */}
      <mesh castShadow>
        <boxGeometry args={[0.38, 0.32, 1.88]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Black lower valence */}
      <mesh position={[0.02, -0.22, 0]}>
        <boxGeometry args={[0.34, 0.14, 1.75]} />
        <meshStandardMaterial {...pm} />
      </mesh>
      {/* Fog housings */}
      {[-0.62, 0.62].map((z) => (
        <mesh key={z} position={[-0.08, 0.0, z]}>
          <boxGeometry args={[0.14, 0.14, 0.3]} />
          <meshStandardMaterial {...pm} />
        </mesh>
      ))}
      {/* Tow hook hint */}
      <mesh position={[-0.15, -0.08, -0.35]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.05, 0.012, 8, 14]} />
        <meshStandardMaterial {...chromeMat} />
      </mesh>
    </group>
  )
}

function FrontSteel() {
  return (
    <group position={[D.bumperFront + 0.08, 0.42, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.42, 0.48, 1.98]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      <mesh position={[-0.05, 0.05, 0]}>
        <boxGeometry args={[0.22, 0.24, 0.55]} />
        <meshStandardMaterial color="#2A2C2E" metalness={0.7} roughness={0.35} />
      </mesh>
      {[-0.72, 0.72].map((z) => (
        <mesh key={z} position={[-0.22, -0.05, z]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.06, 0.015, 8, 16]} />
          <meshStandardMaterial {...chromeMat} />
        </mesh>
      ))}
      {[-0.48, 0.48].map((z) => (
        <mesh key={`b-${z}`} position={[-0.12, 0.38, z]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.35, 10]} />
          <meshStandardMaterial {...sm} />
        </mesh>
      ))}
      <mesh position={[-0.12, 0.55, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.0, 10]} />
        <meshStandardMaterial {...sm} />
      </mesh>
    </group>
  )
}

function FrontHybrid() {
  return (
    <group position={[D.bumperFront + 0.12, 0.42, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.36, 0.3, 1.88]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      <mesh position={[0, -0.26, 0]} castShadow>
        <boxGeometry args={[0.4, 0.18, 1.95]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      {[-0.75, 0.75].map((z) => (
        <mesh key={z} position={[-0.18, -0.26, z]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.05, 0.012, 8, 16]} />
          <meshStandardMaterial {...chromeMat} />
        </mesh>
      ))}
    </group>
  )
}

function RearStock() {
  return (
    <group position={[D.bedRear + 0.28, 0.45, 0]}>
      {/* Bright chrome Tacoma rear bumper */}
      <mesh castShadow>
        <boxGeometry args={[0.34, 0.3, 1.92]} />
        <meshStandardMaterial color="#D8DCE0" metalness={1} roughness={0.08} />
      </mesh>
      {/* End-cap shine */}
      {[-0.85, 0.85].map((z) => (
        <mesh key={z} position={[0.02, 0, z]} castShadow>
          <boxGeometry args={[0.3, 0.28, 0.22]} />
          <meshStandardMaterial {...chromeMat} />
        </mesh>
      ))}
      {/* Black step pad */}
      <mesh position={[0.02, 0.12, 0]}>
        <boxGeometry args={[0.28, 0.06, 0.9]} />
        <meshStandardMaterial {...pm} />
      </mesh>
      <mesh position={[0.22, -0.05, 0]}>
        <boxGeometry args={[0.28, 0.1, 0.18]} />
        <meshStandardMaterial {...sm} />
      </mesh>
    </group>
  )
}

function RearSteel() {
  return (
    <group position={[D.bedRear + 0.3, 0.42, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.4, 0.35, 1.95]} />
        <meshStandardMaterial {...sm} />
      </mesh>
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
    <group position={[D.bedRear + 0.3, 0.48, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.36, 0.32, 1.9]} />
        <meshStandardMaterial {...sm} />
      </mesh>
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
      {[0.4, 0.65].map((z) => (
        <mesh key={z} position={[0.2, 0.25, z]} castShadow>
          <boxGeometry args={[0.18, 0.35, 0.15]} />
          <meshStandardMaterial color="#3D6B4F" roughness={0.65} />
        </mesh>
      ))}
    </group>
  )
}
