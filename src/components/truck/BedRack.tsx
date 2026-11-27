import { useMemo } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import type { CategoryId } from '../../data/catalog'
import { steelMat as sm, plasticMat as pm } from './materials'
import { D } from './dimensions'

interface Props {
  style: string
  attachment: string
  onPartClick: (id: CategoryId) => void
  onPartHover: (id: CategoryId | null) => void
  highlighted: boolean
  attachmentHighlighted: boolean
}

const BED = {
  z: D.bedOuterW / 2 - 0.08,
  y: D.bedRailY,
  xStart: D.bedFront + 0.12,
  xEnd: D.bedRear - 0.1,
}

export function BedRack({
  style,
  attachment,
  onPartClick,
  onPartHover,
  highlighted,
  attachmentHighlighted,
}: Props) {
  if (style === 'none' && attachment === 'none') return null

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
      {style !== 'none' && (
        <group
          onClick={click('bedRack')}
          onPointerOver={hover('bedRack')}
          onPointerOut={unhover}
        >
          {style === 'overland' && <OverlandHoop />}
          {style === 'platform' && <FlatPlatform />}
          {style === 'utility' && <UtilityBars />}
          {highlighted && (
            <mesh position={[1.4, 1.85, 0]}>
              <boxGeometry args={[2.2, 1.0, 1.7]} />
              <meshBasicMaterial color="#C45C26" transparent opacity={0.1} depthWrite={false} />
            </mesh>
          )}
        </group>
      )}

      {style !== 'none' && attachment !== 'none' && (
        <group
          onClick={click('bedAttachment')}
          onPointerOver={hover('bedAttachment')}
          onPointerOut={unhover}
        >
          {attachment === 'awning' && <Awning />}
          {attachment === 'hiLift' && <HiLift />}
          {attachment === 'boards' && <RecoveryBoards />}
          {attachment === 'jerry' && <JerryCans />}
          {attachmentHighlighted && (
            <mesh position={[2.2, 1.7, 0.85]}>
              <boxGeometry args={[0.6, 0.8, 0.5]} />
              <meshBasicMaterial color="#C45C26" transparent opacity={0.15} depthWrite={false} />
            </mesh>
          )}
        </group>
      )}
    </group>
  )
}

function Tube({
  start,
  end,
  radius = 0.035,
}: {
  start: [number, number, number]
  end: [number, number, number]
  radius?: number
}) {
  const { mid, quat, len } = useMemo(() => {
    const a = new THREE.Vector3(...start)
    const b = new THREE.Vector3(...end)
    const midVec = a.clone().add(b).multiplyScalar(0.5)
    const dir = b.clone().sub(a)
    const length = dir.length()
    const quatLocal = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize(),
    )
    return { mid: midVec.toArray() as [number, number, number], quat: quatLocal, len: length }
  }, [start, end])

  return (
    <mesh position={mid} quaternion={quat} castShadow>
      <cylinderGeometry args={[radius, radius, len, 10]} />
      <meshStandardMaterial {...sm} />
    </mesh>
  )
}

function OverlandHoop() {
  const y = BED.y
  const z = BED.z
  return (
    <group>
      <Tube start={[BED.xStart, 1.15, z]} end={[BED.xStart, y + 0.55, z]} />
      <Tube start={[BED.xStart, 1.15, -z]} end={[BED.xStart, y + 0.55, -z]} />
      <Tube start={[BED.xEnd, 1.15, z]} end={[BED.xEnd, y + 0.55, z]} />
      <Tube start={[BED.xEnd, 1.15, -z]} end={[BED.xEnd, y + 0.55, -z]} />
      <Tube start={[BED.xStart, y + 0.55, z]} end={[BED.xEnd, y + 0.55, z]} />
      <Tube start={[BED.xStart, y + 0.55, -z]} end={[BED.xEnd, y + 0.55, -z]} />
      <Tube start={[BED.xStart, y + 0.55, z]} end={[BED.xStart, y + 0.55, -z]} />
      <Tube start={[1.4, y + 0.55, z]} end={[1.4, y + 0.55, -z]} />
      <Tube start={[BED.xEnd, y + 0.55, z]} end={[BED.xEnd, y + 0.55, -z]} />
      <Tube start={[BED.xEnd, y + 0.55, z]} end={[BED.xEnd, y + 0.9, 0]} radius={0.03} />
      <Tube start={[BED.xEnd, y + 0.55, -z]} end={[BED.xEnd, y + 0.9, 0]} radius={0.03} />
    </group>
  )
}

function FlatPlatform() {
  return (
    <group>
      <mesh position={[1.42, BED.y + 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.04, 1.5]} />
        <meshStandardMaterial color="#3A3D40" metalness={0.6} roughness={0.45} />
      </mesh>
      {[
        [0.5, 0.7],
        [0.5, -0.7],
        [2.3, 0.7],
        [2.3, -0.7],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 1.35, z]} castShadow>
          <boxGeometry args={[0.05, 0.45, 0.05]} />
          <meshStandardMaterial {...sm} />
        </mesh>
      ))}
      <mesh position={[1.42, BED.y + 0.58, 0.72]} castShadow>
        <boxGeometry args={[2.0, 0.08, 0.04]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      <mesh position={[1.42, BED.y + 0.58, -0.72]} castShadow>
        <boxGeometry args={[2.0, 0.08, 0.04]} />
        <meshStandardMaterial {...sm} />
      </mesh>
    </group>
  )
}

function UtilityBars() {
  return (
    <group>
      {[0.7, 1.4, 2.1].map((x) => (
        <mesh key={x} position={[x, BED.y + 0.35, 0]} castShadow>
          <boxGeometry args={[0.06, 0.06, 1.5]} />
          <meshStandardMaterial {...sm} />
        </mesh>
      ))}
      {[0.7, 1.4, 2.1].flatMap((x) =>
        [0.72, -0.72].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 1.25, z]} castShadow>
            <boxGeometry args={[0.04, 0.25, 0.04]} />
            <meshStandardMaterial {...sm} />
          </mesh>
        )),
      )}
    </group>
  )
}

function Awning() {
  return (
    <group position={[1.4, BED.y + 0.62, 0.78]}>
      <mesh castShadow>
        <boxGeometry args={[1.8, 0.1, 0.14]} />
        <meshStandardMaterial color="#2C3034" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.02, 0.02]}>
        <boxGeometry args={[1.7, 0.06, 0.1]} />
        <meshStandardMaterial color="#D4C4A0" roughness={0.85} />
      </mesh>
    </group>
  )
}

function HiLift() {
  return (
    <group position={[BED.xEnd - 0.08, 1.55, 0.78]}>
      <mesh castShadow>
        <boxGeometry args={[0.06, 0.9, 0.08]} />
        <meshStandardMaterial color="#C45C26" metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.12, 0.08, 0.12]} />
        <meshStandardMaterial {...pm} />
      </mesh>
    </group>
  )
}

function RecoveryBoards() {
  return (
    <group position={[1.5, BED.y + 0.62, -0.78]}>
      <mesh rotation={[0.15, 0, 0]} castShadow>
        <boxGeometry args={[1.2, 0.04, 0.22]} />
        <meshStandardMaterial color="#E85D04" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.05, 0]} rotation={[0.15, 0, 0]} castShadow>
        <boxGeometry args={[1.2, 0.04, 0.22]} />
        <meshStandardMaterial color="#E85D04" roughness={0.7} />
      </mesh>
    </group>
  )
}

function JerryCans() {
  return (
    <group position={[BED.xEnd - 0.15, 1.45, 0]}>
      {[0.28, -0.28].map((z) => (
        <mesh key={z} position={[0, 0, z]} castShadow>
          <boxGeometry args={[0.22, 0.4, 0.18]} />
          <meshStandardMaterial color="#3D6B4F" roughness={0.65} />
        </mesh>
      ))}
    </group>
  )
}
