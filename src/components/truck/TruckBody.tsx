import { RoundedBox } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { CategoryId } from '../../data/catalog'
import { D } from './dimensions'
import {
  bodyMat,
  plasticMat as pm,
  glassMat,
  chromeMat,
  steelMat as sm,
  overfenderMat,
  grilleMat,
} from './materials'

interface Props {
  bedCover: string
  sideSteps: string
  onPartClick: (id: CategoryId) => void
  onPartHover: (id: CategoryId | null) => void
  coverHighlighted: boolean
  stepsHighlighted: boolean
}

/** Black plastic overfender lip around the wheel opening (outer face only) */
function OverfenderArch({ x, side }: { x: number; side: number }) {
  const z = side * 1.04
  return (
    <group>
      {/* Top lip */}
      <mesh position={[x, 1.02, z]} castShadow>
        <boxGeometry args={[1.0, 0.12, 0.11]} />
        <meshStandardMaterial {...overfenderMat} />
      </mesh>
      {/* Front leg */}
      <mesh position={[x - 0.48, 0.72, z]} castShadow>
        <boxGeometry args={[0.14, 0.55, 0.11]} />
        <meshStandardMaterial {...overfenderMat} />
      </mesh>
      {/* Rear leg */}
      <mesh position={[x + 0.48, 0.72, z]} castShadow>
        <boxGeometry args={[0.14, 0.55, 0.11]} />
        <meshStandardMaterial {...overfenderMat} />
      </mesh>
      {/* Lower corners */}
      <mesh position={[x - 0.42, 0.42, z]} castShadow>
        <boxGeometry args={[0.22, 0.14, 0.11]} />
        <meshStandardMaterial {...overfenderMat} />
      </mesh>
      <mesh position={[x + 0.42, 0.42, z]} castShadow>
        <boxGeometry args={[0.22, 0.14, 0.11]} />
        <meshStandardMaterial {...overfenderMat} />
      </mesh>
    </group>
  )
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

  const cabLen = D.cabRear - D.cabFront
  const cabMid = (D.cabFront + D.cabRear) / 2
  const bedLen = D.bedRear - D.bedFront
  const bedMid = (D.bedFront + D.bedRear) / 2

  return (
    <group>
      {/* Chassis */}
      <mesh position={[0.05, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.3, 0.14, 0.8]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      <mesh position={[-2.0, 0.26, 0]}>
        <boxGeometry args={[0.95, 0.08, 1.15]} />
        <meshStandardMaterial color="#3A3C3E" metalness={0.5} roughness={0.55} />
      </mesh>

      {/* ===== FRONT CLIP ===== */}
      {/* Hood base */}
      <RoundedBox
        args={[1.15, 0.12, 1.78]}
        radius={0.04}
        smoothness={4}
        position={[-2.1, 1.18, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial {...bodyMat} />
      </RoundedBox>
      {/* Power bulge — raised center */}
      <RoundedBox
        args={[0.95, 0.12, 0.78]}
        radius={0.03}
        smoothness={4}
        position={[-2.12, 1.28, 0]}
        castShadow
      >
        <meshStandardMaterial {...bodyMat} />
      </RoundedBox>
      {/* Hood ridges */}
      {[-0.52, 0.52].map((z) => (
        <RoundedBox
          key={z}
          args={[0.95, 0.05, 0.14]}
          radius={0.02}
          position={[-2.1, 1.24, z]}
          castShadow
        >
          <meshStandardMaterial {...bodyMat} />
        </RoundedBox>
      ))}

      {/* Front fenders */}
      {[-1, 1].map((side) => (
        <group key={`ff-${side}`}>
          <RoundedBox
            args={[1.2, 0.78, 0.28]}
            radius={0.05}
            smoothness={4}
            position={[-1.95, 0.9, side * 0.9]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial {...bodyMat} />
          </RoundedBox>
          {/* Black overfender — outer lip only (doesn't cut through tire) */}
          <OverfenderArch x={D.frontAxle} side={side} />
        </group>
      ))}

      {/* BIG trapezoid grille — stepped wider at top */}
      <group position={[-2.62, 0.95, 0]}>
        <RoundedBox args={[0.14, 0.72, 1.62]} radius={0.02} castShadow>
          <meshStandardMaterial color="#141618" metalness={0.5} roughness={0.35} />
        </RoundedBox>
        {/* Trapezoid plates */}
        <mesh position={[0.04, 0.22, 0]} castShadow>
          <boxGeometry args={[0.1, 0.26, 1.55]} />
          <meshStandardMaterial {...grilleMat} />
        </mesh>
        <mesh position={[0.04, 0.0, 0]} castShadow>
          <boxGeometry args={[0.1, 0.22, 1.35]} />
          <meshStandardMaterial {...grilleMat} />
        </mesh>
        <mesh position={[0.04, -0.2, 0]} castShadow>
          <boxGeometry args={[0.1, 0.18, 1.12]} />
          <meshStandardMaterial {...grilleMat} />
        </mesh>
        {/* Angled side cheeks of trapezoid */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[0.04, 0.05, side * 0.68]}
            rotation={[0, 0, side * -0.35]}
            castShadow
          >
            <boxGeometry args={[0.08, 0.55, 0.18]} />
            <meshStandardMaterial color="#1A1C1E" metalness={0.45} roughness={0.4} />
          </mesh>
        ))}
        {/* Bars */}
        {[-0.18, -0.04, 0.1, 0.24].map((y, i) => (
          <mesh key={y} position={[0.09, y, 0]}>
            <boxGeometry args={[0.05, 0.04, 0.95 + i * 0.12]} />
            <meshStandardMaterial color="#5A6066" metalness={0.65} roughness={0.3} />
          </mesh>
        ))}
        {[-0.42, -0.21, 0, 0.21, 0.42].map((z) => (
          <mesh key={z} position={[0.08, 0.04, z]}>
            <boxGeometry args={[0.03, 0.5, 0.03]} />
            <meshStandardMaterial color="#2A2E32" metalness={0.4} roughness={0.45} />
          </mesh>
        ))}
      </group>

      {/* Wrap-around headlights */}
      {[-1, 1].map((side) => (
        <group key={`hl-${side}`} position={[-2.58, 0.98, side * 0.78]}>
          <RoundedBox args={[0.28, 0.32, 0.42]} radius={0.04} castShadow>
            <meshStandardMaterial
              color="#EAF2FA"
              emissive="#B8C8D8"
              emissiveIntensity={0.35}
              metalness={0.4}
              roughness={0.1}
              transparent
              opacity={0.9}
            />
          </RoundedBox>
          <mesh position={[0.04, -0.02, side * 0.02]}>
            <boxGeometry args={[0.2, 0.24, 0.32]} />
            <meshStandardMaterial {...pm} />
          </mesh>
          {/* Top DRL */}
          <mesh position={[-0.1, 0.12, 0]}>
            <boxGeometry args={[0.05, 0.04, 0.36]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#EEF4FF"
              emissiveIntensity={1.4}
              roughness={0.12}
            />
          </mesh>
          {/* Side wrap */}
          <RoundedBox
            args={[0.22, 0.26, 0.14]}
            radius={0.03}
            position={[0.14, 0, side * 0.22]}
            castShadow
          >
            <meshStandardMaterial
              color="#D8E4F0"
              metalness={0.45}
              roughness={0.12}
              transparent
              opacity={0.75}
            />
          </RoundedBox>
        </group>
      ))}

      {/* ===== DOUBLE CAB ===== */}
      <RoundedBox
        args={[cabLen, D.cabBeltY - D.cabLowerY + 0.08, D.cabWidth]}
        radius={0.06}
        smoothness={4}
        position={[cabMid, (D.cabLowerY + D.cabBeltY) / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial {...bodyMat} />
      </RoundedBox>

      {/* Belt character line */}
      {[-1, 1].map((side) => (
        <mesh key={`belt-${side}`} position={[cabMid, D.cabBeltY, side * 0.93]}>
          <boxGeometry args={[cabLen - 0.1, 0.05, 0.035]} />
          <meshStandardMaterial color="#8A9186" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}

      {/* Greenhouse — slightly inset, truck-like not van */}
      <RoundedBox
        args={[cabLen - 0.45, 0.55, 1.62]}
        radius={0.04}
        position={[cabMid + 0.08, 1.55, 0]}
        castShadow
      >
        <meshStandardMaterial {...bodyMat} />
      </RoundedBox>

      {/* Roof */}
      <RoundedBox
        args={[cabLen - 0.4, 0.08, 1.66]}
        radius={0.03}
        position={[cabMid + 0.1, D.cabRoofY - 0.02, 0]}
        castShadow
      >
        <meshStandardMaterial {...bodyMat} />
      </RoundedBox>
      {[-0.7, 0.7].map((z) => (
        <mesh key={z} position={[cabMid + 0.1, D.cabRoofY + 0.04, z]}>
          <boxGeometry args={[1.55, 0.035, 0.055]} />
          <meshStandardMaterial {...pm} />
        </mesh>
      ))}

      {/* Steep windshield */}
      <mesh position={[D.cabFront + 0.22, 1.5, 0]} rotation={[0, 0, -0.52]} castShadow>
        <boxGeometry args={[0.07, 0.78, 1.52]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      {/* Side glass + black B-pillars */}
      {[-1, 1].map((side) => (
        <group key={`glass-${side}`}>
          <mesh position={[-1.3, 1.52, side * 0.9]} castShadow>
            <boxGeometry args={[0.72, 0.46, 0.05]} />
            <meshStandardMaterial {...glassMat} />
          </mesh>
          <mesh position={[-0.35, 1.52, side * 0.9]} castShadow>
            <boxGeometry args={[0.68, 0.46, 0.05]} />
            <meshStandardMaterial {...glassMat} />
          </mesh>
          <mesh position={[-0.82, 1.52, side * 0.92]}>
            <boxGeometry args={[0.14, 0.55, 0.06]} />
            <meshStandardMaterial {...pm} />
          </mesh>
          <mesh position={[cabMid, 1.78, side * 0.91]}>
            <boxGeometry args={[cabLen - 0.5, 0.04, 0.04]} />
            <meshStandardMaterial {...pm} />
          </mesh>
        </group>
      ))}

      {/* Rear glass */}
      <mesh position={[D.cabRear - 0.03, 1.5, 0]} castShadow>
        <boxGeometry args={[0.05, 0.52, 1.48]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>

      {/* Door handles + TACOMA badge */}
      {[-1.22, -0.38].flatMap((x) =>
        [-1, 1].map((side) => (
          <RoundedBox
            key={`dh-${x}-${side}`}
            args={[0.15, 0.05, 0.04]}
            radius={0.01}
            position={[x, 1.05, side * 0.94]}
          >
            <meshStandardMaterial {...bodyMat} />
          </RoundedBox>
        )),
      )}
      {[-1, 1].map((side) => (
        <mesh key={`badge-${side}`} position={[-1.32, 0.78, side * 0.93]}>
          <boxGeometry args={[0.45, 0.07, 0.025]} />
          <meshStandardMaterial color="#111314" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* Mirrors */}
      {[-1, 1].map((side) => (
        <group key={`mir-${side}`} position={[D.cabFront + 0.4, 1.3, side * 1.0]}>
          <mesh position={[0, -0.04, side * 0.06]}>
            <boxGeometry args={[0.08, 0.1, 0.1]} />
            <meshStandardMaterial {...pm} />
          </mesh>
          <RoundedBox
            args={[0.14, 0.22, 0.24]}
            radius={0.03}
            position={[0.02, 0.02, side * 0.18]}
            castShadow
          >
            <meshStandardMaterial {...bodyMat} />
          </RoundedBox>
          <mesh position={[0.09, 0.02, side * 0.18]}>
            <boxGeometry args={[0.02, 0.17, 0.2]} />
            <meshStandardMaterial color="#A8B8C8" metalness={0.95} roughness={0.08} />
          </mesh>
          <mesh position={[0.02, 0.08, side * 0.18]}>
            <boxGeometry args={[0.12, 0.03, 0.2]} />
            <meshStandardMaterial
              color="#FFAA44"
              emissive="#884400"
              emissiveIntensity={0.35}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[D.cabRear - 0.2, D.cabRoofY + 0.08, 0]} castShadow>
        <boxGeometry args={[0.14, 0.1, 0.07]} />
        <meshStandardMaterial {...pm} />
      </mesh>

      {/* ===== LONG BED ===== */}
      <mesh position={[bedMid, D.bedFloorY, 0]} castShadow receiveShadow>
        <boxGeometry args={[bedLen, 0.06, D.bedInnerW]} />
        <meshStandardMaterial color="#2A2C2E" metalness={0.2} roughness={0.88} />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={`bed-${side}`}>
          <RoundedBox
            args={[bedLen, D.bedRailY - D.bedFloorY, 0.14]}
            radius={0.03}
            position={[bedMid, (D.bedFloorY + D.bedRailY) / 2, side * (D.bedOuterW / 2)]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial {...bodyMat} />
          </RoundedBox>
          <mesh position={[bedMid, D.bedRailY, side * (D.bedOuterW / 2)]}>
            <boxGeometry args={[bedLen, 0.05, 0.16]} />
            <meshStandardMaterial {...pm} />
          </mesh>
          <OverfenderArch x={D.rearAxle} side={side} />
          <RoundedBox
            args={[1.2, 0.58, 0.16]}
            radius={0.04}
            position={[D.rearAxle, 0.98, side * 0.9]}
            castShadow
          >
            <meshStandardMaterial {...bodyMat} />
          </RoundedBox>
        </group>
      ))}

      {/* Tailgate */}
      <RoundedBox
        args={[0.12, D.bedRailY - D.bedFloorY - 0.04, D.bedInnerW + 0.1]}
        radius={0.03}
        position={[D.bedRear + 0.05, (D.bedFloorY + D.bedRailY) / 2 + 0.02, 0]}
        castShadow
      >
        <meshStandardMaterial {...bodyMat} />
      </RoundedBox>
      <mesh position={[D.bedRear + 0.12, 1.0, 0]}>
        <boxGeometry args={[0.04, 0.06, 0.34]} />
        <meshStandardMaterial {...pm} />
      </mesh>
      <mesh position={[D.bedRear + 0.12, 1.16, 0]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.035, 24]} />
        <meshStandardMaterial {...chromeMat} />
      </mesh>

      {/* Vertical C-taillights */}
      {[-1, 1].map((side) => (
        <group key={`tl-${side}`} position={[D.bedRear + 0.04, 1.14, side * 0.74]}>
          <RoundedBox args={[0.12, 0.48, 0.24]} radius={0.02} castShadow>
            <meshStandardMaterial
              color="#C02020"
              emissive="#701010"
              emissiveIntensity={0.5}
              roughness={0.22}
            />
          </RoundedBox>
          <mesh position={[0.01, -0.14, 0]}>
            <boxGeometry args={[0.09, 0.16, 0.18]} />
            <meshStandardMaterial
              color="#E8EEF4"
              metalness={0.35}
              roughness={0.12}
              transparent
              opacity={0.8}
            />
          </mesh>
          <mesh position={[-0.02, 0.16, 0]}>
            <boxGeometry args={[0.05, 0.08, 0.22]} />
            <meshStandardMaterial
              color="#FF2020"
              emissive="#FF1010"
              emissiveIntensity={0.9}
              roughness={0.15}
            />
          </mesh>
        </group>
      ))}

      {/* Bed cover */}
      <group
        onClick={click('bedCover')}
        onPointerOver={hover('bedCover')}
        onPointerOut={unhover}
      >
        {bedCover === 'tonneau' && (
          <mesh position={[bedMid, D.bedRailY + 0.03, 0]} castShadow>
            <boxGeometry args={[bedLen - 0.05, 0.04, D.bedInnerW]} />
            <meshStandardMaterial color="#1A1C1E" roughness={0.85} />
          </mesh>
        )}
        {bedCover === 'hardfold' &&
          [0.55, 1.25, 1.95].map((x) => (
            <mesh key={x} position={[x, D.bedRailY + 0.04, 0]} castShadow>
              <boxGeometry args={[0.68, 0.05, D.bedInnerW]} />
              <meshStandardMaterial color="#1E2226" metalness={0.2} roughness={0.55} />
            </mesh>
          ))}
        {coverHighlighted && (
          <mesh position={[bedMid, D.bedRailY + 0.05, 0]}>
            <boxGeometry args={[bedLen, 0.25, D.bedInnerW + 0.1]} />
            <meshBasicMaterial color="#C45C26" transparent opacity={0.1} depthWrite={false} />
          </mesh>
        )}
      </group>

      {/* Side steps */}
      <group
        onClick={click('sideSteps')}
        onPointerOver={hover('sideSteps')}
        onPointerOut={unhover}
      >
        {sideSteps === 'rails' &&
          [-1, 1].map((side) => (
            <mesh key={side} position={[cabMid, 0.4, side * 1.0]} castShadow>
              <boxGeometry args={[cabLen - 0.15, 0.06, 0.12]} />
              <meshStandardMaterial {...sm} />
            </mesh>
          ))}
        {sideSteps === 'rock' &&
          [-1, 1].map((side) => (
            <group key={side}>
              <mesh position={[cabMid, 0.34, side * 1.02]} castShadow>
                <boxGeometry args={[cabLen + 0.1, 0.12, 0.14]} />
                <meshStandardMaterial {...sm} />
              </mesh>
              {[-1.5, -0.7, 0.05].map((x) => (
                <mesh key={x} position={[x, 0.24, side * 1.02]} castShadow>
                  <boxGeometry args={[0.08, 0.18, 0.1]} />
                  <meshStandardMaterial {...sm} />
                </mesh>
              ))}
            </group>
          ))}
        {stepsHighlighted &&
          [-1, 1].map((side) => (
            <mesh key={side} position={[cabMid, 0.38, side * 1.0]}>
              <boxGeometry args={[cabLen, 0.22, 0.22]} />
              <meshBasicMaterial color="#C45C26" transparent opacity={0.1} depthWrite={false} />
            </mesh>
          ))}
      </group>
    </group>
  )
}
