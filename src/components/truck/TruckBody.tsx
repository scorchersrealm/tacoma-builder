import type { ThreeEvent } from '@react-three/fiber'
import type { CategoryId } from '../../data/catalog'
import {
  bodyMat,
  bodyDarkMat,
  plasticMat as pm,
  glassMat,
  chromeMat,
  steelMat as sm,
} from './materials'

interface Props {
  bedCover: string
  sideSteps: string
  onPartClick: (id: CategoryId) => void
  onPartHover: (id: CategoryId | null) => void
  coverHighlighted: boolean
  stepsHighlighted: boolean
}

export function TruckBody({
  bedCover,
  sideSteps,
  onPartClick,
  onPartHover,
  coverHighlighted,
  stepsHighlighted,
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
      {/* ===== FRAME / CHASSIS ===== */}
      <mesh position={[0.15, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.0, 0.18, 0.9]} />
        <meshStandardMaterial {...sm} />
      </mesh>

      {/* ===== CAB (Double / Full Cab) ===== */}
      {/* Lower cab body */}
      <mesh position={[-0.85, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.85, 1.85]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Cab upper / greenhouse */}
      <mesh position={[-0.75, 1.45, 0]} castShadow>
        <boxGeometry args={[1.9, 0.7, 1.7]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Roof */}
      <mesh position={[-0.75, 1.78, 0]} castShadow>
        <boxGeometry args={[1.95, 0.08, 1.72]} />
        <meshStandardMaterial {...bodyDarkMat} />
      </mesh>

      {/* Windshield */}
      <mesh position={[-1.7, 1.4, 0]} rotation={[0, 0, -0.35]} castShadow>
        <boxGeometry args={[0.05, 0.65, 1.55]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      {/* Rear cab glass */}
      <mesh position={[0.18, 1.4, 0]} castShadow>
        <boxGeometry args={[0.04, 0.55, 1.5]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      {/* Side windows — left */}
      <mesh position={[-1.2, 1.4, 0.86]} castShadow>
        <boxGeometry args={[0.7, 0.45, 0.04]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      <mesh position={[-0.35, 1.4, 0.86]} castShadow>
        <boxGeometry args={[0.7, 0.45, 0.04]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      {/* Side windows — right */}
      <mesh position={[-1.2, 1.4, -0.86]} castShadow>
        <boxGeometry args={[0.7, 0.45, 0.04]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      <mesh position={[-0.35, 1.4, -0.86]} castShadow>
        <boxGeometry args={[0.7, 0.45, 0.04]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>

      {/* Door belt lines / handles */}
      {[-1.2, -0.4].flatMap((x) =>
        [0.93, -0.93].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 1.05, z]}>
            <boxGeometry args={[0.12, 0.04, 0.03]} />
            <meshStandardMaterial {...chromeMat} />
          </mesh>
        )),
      )}

      {/* Hood */}
      <mesh position={[-2.05, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.15, 0.12, 1.7]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Fenders front */}
      <mesh position={[-1.55, 0.75, 0.95]} castShadow>
        <boxGeometry args={[1.0, 0.55, 0.18]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      <mesh position={[-1.55, 0.75, -0.95]} castShadow>
        <boxGeometry args={[1.0, 0.55, 0.18]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>

      {/* Grill */}
      <mesh position={[-2.55, 0.85, 0]} castShadow>
        <boxGeometry args={[0.12, 0.45, 1.5]} />
        <meshStandardMaterial {...pm} />
      </mesh>
      {/* Grill bars */}
      {[-0.12, 0, 0.12].map((y) => (
        <mesh key={y} position={[-2.58, 0.85 + y, 0]}>
          <boxGeometry args={[0.04, 0.04, 1.35]} />
          <meshStandardMaterial {...chromeMat} />
        </mesh>
      ))}
      {/* Headlights */}
      {[-0.7, 0.7].map((z) => (
        <mesh key={z} position={[-2.58, 0.85, z]} castShadow>
          <boxGeometry args={[0.1, 0.22, 0.28]} />
          <meshStandardMaterial
            color="#E8F0FF"
            emissive="#C8D8F0"
            emissiveIntensity={0.35}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>
      ))}

      {/* ===== LONG BED ===== */}
      {/* Bed floor */}
      <mesh position={[1.45, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.08, 1.65]} />
        <meshStandardMaterial color="#3A3C3E" metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Bed sides */}
      <mesh position={[1.45, 1.05, 0.82]} castShadow>
        <boxGeometry args={[2.3, 0.7, 0.1]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      <mesh position={[1.45, 1.05, -0.82]} castShadow>
        <boxGeometry args={[2.3, 0.7, 0.1]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Tailgate */}
      <mesh position={[2.55, 1.0, 0]} castShadow>
        <boxGeometry args={[0.1, 0.65, 1.65]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Tailgate handle */}
      <mesh position={[2.61, 0.95, 0]}>
        <boxGeometry args={[0.04, 0.06, 0.35]} />
        <meshStandardMaterial {...chromeMat} />
      </mesh>
      {/* Bed rails top */}
      <mesh position={[1.45, 1.38, 0.82]}>
        <boxGeometry args={[2.3, 0.05, 0.12]} />
        <meshStandardMaterial {...pm} />
      </mesh>
      <mesh position={[1.45, 1.38, -0.82]}>
        <boxGeometry args={[2.3, 0.05, 0.12]} />
        <meshStandardMaterial {...pm} />
      </mesh>
      {/* Rear fenders / wheel flares */}
      <mesh position={[1.85, 0.75, 0.95]} castShadow>
        <boxGeometry args={[1.1, 0.55, 0.18]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      <mesh position={[1.85, 0.75, -0.95]} castShadow>
        <boxGeometry args={[1.1, 0.55, 0.18]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>

      {/* Taillights */}
      {[-0.7, 0.7].map((z) => (
        <mesh key={`tl-${z}`} position={[2.6, 1.15, z]}>
          <boxGeometry args={[0.06, 0.22, 0.2]} />
          <meshStandardMaterial
            color="#C03030"
            emissive="#801010"
            emissiveIntensity={0.4}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* ===== BED COVER ===== */}
      <group
        onClick={click('bedCover')}
        onPointerOver={hover('bedCover')}
        onPointerOut={unhover}
      >
        {bedCover === 'tonneau' && (
          <mesh position={[1.45, 1.42, 0]} castShadow>
            <boxGeometry args={[2.25, 0.04, 1.55]} />
            <meshStandardMaterial color="#1A1C1E" roughness={0.85} />
          </mesh>
        )}
        {bedCover === 'hardfold' && (
          <group>
            {[0.7, 1.45, 2.2].map((x) => (
              <mesh key={x} position={[x, 1.43, 0]} castShadow>
                <boxGeometry args={[0.72, 0.05, 1.55]} />
                <meshStandardMaterial color="#1E2226" metalness={0.2} roughness={0.55} />
              </mesh>
            ))}
          </group>
        )}
        {coverHighlighted && (
          <mesh position={[1.45, 1.4, 0]}>
            <boxGeometry args={[2.3, 0.3, 1.6]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.12} depthWrite={false} />
          </mesh>
        )}
      </group>

      {/* ===== SIDE STEPS ===== */}
      <group
        onClick={click('sideSteps')}
        onPointerOver={hover('sideSteps')}
        onPointerOut={unhover}
      >
        {sideSteps === 'rails' && (
          <>
            {[0.95, -0.95].map((z) => (
              <mesh key={z} position={[-0.5, 0.38, z]} castShadow>
                <boxGeometry args={[2.0, 0.06, 0.12]} />
                <meshStandardMaterial {...sm} />
              </mesh>
            ))}
          </>
        )}
        {sideSteps === 'rock' && (
          <>
            {[0.98, -0.98].map((z) => (
              <group key={z}>
                <mesh position={[-0.4, 0.32, z]} castShadow>
                  <boxGeometry args={[2.4, 0.12, 0.14]} />
                  <meshStandardMaterial {...sm} />
                </mesh>
                {[-1.2, -0.4, 0.4].map((x) => (
                  <mesh key={x} position={[x, 0.22, z]} castShadow>
                    <boxGeometry args={[0.08, 0.2, 0.1]} />
                    <meshStandardMaterial {...sm} />
                  </mesh>
                ))}
              </group>
            ))}
          </>
        )}
        {stepsHighlighted && (
          <>
            {[0.95, -0.95].map((z) => (
              <mesh key={z} position={[-0.5, 0.35, z]}>
                <boxGeometry args={[2.2, 0.25, 0.25]} />
                <meshBasicMaterial color="#C45C26" transparent opacity={0.12} depthWrite={false} />
              </mesh>
            ))}
          </>
        )}
      </group>

      {/* Mirrors */}
      {[0.95, -0.95].map((z) => (
        <group key={`m-${z}`} position={[-1.7, 1.25, z]}>
          <mesh castShadow>
            <boxGeometry args={[0.08, 0.18, 0.22]} />
            <meshStandardMaterial {...pm} />
          </mesh>
          <mesh position={[0.02, 0, z > 0 ? 0.02 : -0.02]}>
            <boxGeometry args={[0.02, 0.14, 0.16]} />
            <meshStandardMaterial color="#A0B0C0" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      ))}

      {/* Antenna stub */}
      <mesh position={[0.05, 1.95, 0.7]}>
        <cylinderGeometry args={[0.01, 0.01, 0.35, 6]} />
        <meshStandardMaterial {...pm} />
      </mesh>
    </group>
  )
}
