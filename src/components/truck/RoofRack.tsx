import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import type { CategoryId } from '../../data/catalog'
import { steelMat as sm } from './materials'
import { D } from './dimensions'

interface Props {
  style: string
  attachment: string
  onPartClick: (id: CategoryId) => void
  onPartHover: (id: CategoryId | null) => void
  highlighted: boolean
  attachmentHighlighted: boolean
}

const ROOF = {
  y: D.roofY,
  xStart: D.cabFront + 0.35,
  xEnd: D.cabRear - 0.15,
  z: 0.58,
}

export function RoofRack({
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
          onClick={click('roofRack')}
          onPointerOver={hover('roofRack')}
          onPointerOut={unhover}
        >
          {style === 'crossbars' && <Crossbars />}
          {style === 'basket' && <ExpeditionBasket />}
          {style === 'platform' && <RoofPlatform />}
          {highlighted && (
            <mesh position={[-0.85, ROOF.y + 0.25, 0]}>
              <boxGeometry args={[2.2, 0.5, 1.4]} />
              <meshBasicMaterial color="#C45C26" transparent opacity={0.1} depthWrite={false} />
            </mesh>
          )}
        </group>
      )}

      {style !== 'none' && attachment !== 'none' && (
        <group
          onClick={click('roofAttachment')}
          onPointerOver={hover('roofAttachment')}
          onPointerOut={unhover}
        >
          {attachment === 'lightbar' && <LightBar />}
          {attachment === 'cargoBox' && <CargoBox />}
          {attachment === 'solar' && <SolarPanel />}
          {attachmentHighlighted && (
            <mesh position={[-0.85, ROOF.y + 0.35, 0]}>
              <boxGeometry args={[1.6, 0.4, 1.0]} />
              <meshBasicMaterial color="#C45C26" transparent opacity={0.15} depthWrite={false} />
            </mesh>
          )}
        </group>
      )}
    </group>
  )
}

function Crossbars() {
  return (
    <group>
      {[-1.5, -0.9, -0.3].map((x) => (
        <mesh key={x} position={[x, ROOF.y + 0.08, 0]} castShadow>
          <boxGeometry args={[0.05, 0.04, 1.2]} />
          <meshStandardMaterial {...sm} />
        </mesh>
      ))}
      {/* Feet */}
      {[-1.5, -0.9, -0.3].flatMap((x) =>
        [0.55, -0.55].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, ROOF.y + 0.02, z]}>
            <boxGeometry args={[0.08, 0.06, 0.08]} />
            <meshStandardMaterial color="#1A1C1E" roughness={0.8} />
          </mesh>
        )),
      )}
    </group>
  )
}

function ExpeditionBasket() {
  return (
    <group>
      <mesh position={[-0.85, ROOF.y + 0.12, 0]} castShadow>
        <boxGeometry args={[1.9, 0.03, 1.15]} />
        <meshStandardMaterial color="#3A3D40" metalness={0.55} roughness={0.4} />
      </mesh>
      {/* Side walls */}
      <mesh position={[-0.85, ROOF.y + 0.22, 0.56]} castShadow>
        <boxGeometry args={[1.9, 0.18, 0.03]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      <mesh position={[-0.85, ROOF.y + 0.22, -0.56]} castShadow>
        <boxGeometry args={[1.9, 0.18, 0.03]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      <mesh position={[ROOF.xStart + 0.05, ROOF.y + 0.22, 0]} castShadow>
        <boxGeometry args={[0.03, 0.18, 1.15]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      <mesh position={[ROOF.xEnd - 0.1, ROOF.y + 0.22, 0]} castShadow>
        <boxGeometry args={[0.03, 0.18, 1.15]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      {/* Mesh lattice hint */}
      {[-1.4, -1.0, -0.6, -0.2].map((x) => (
        <mesh key={x} position={[x, ROOF.y + 0.13, 0]}>
          <boxGeometry args={[0.02, 0.01, 1.1]} />
          <meshStandardMaterial {...sm} />
        </mesh>
      ))}
    </group>
  )
}

function RoofPlatform() {
  return (
    <group>
      <mesh position={[-0.85, ROOF.y + 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.95, 0.04, 1.2]} />
        <meshStandardMaterial color="#2E3236" metalness={0.5} roughness={0.45} />
      </mesh>
      <mesh position={[-0.85, ROOF.y + 0.16, 0.58]} castShadow>
        <boxGeometry args={[1.95, 0.08, 0.04]} />
        <meshStandardMaterial {...sm} />
      </mesh>
      <mesh position={[-0.85, ROOF.y + 0.16, -0.58]} castShadow>
        <boxGeometry args={[1.95, 0.08, 0.04]} />
        <meshStandardMaterial {...sm} />
      </mesh>
    </group>
  )
}

function LightBar() {
  const lightRef = useRef<THREE.SpotLight>(null)
  useLayoutEffect(() => {
    lightRef.current?.target.position.set(-4, 0.5, 0)
    lightRef.current?.target.updateMatrixWorld()
  }, [])

  return (
    <group position={[ROOF.xStart + 0.15, ROOF.y + 0.2, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.1, 0.08, 1.05]} />
        <meshStandardMaterial color="#1A1C1E" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-0.04, 0, 0]}>
        <boxGeometry args={[0.03, 0.05, 0.95]} />
        <meshStandardMaterial
          color="#E8F0FF"
          emissive="#A8C8FF"
          emissiveIntensity={1.2}
          metalness={0.2}
          roughness={0.2}
        />
      </mesh>
      <spotLight
        ref={lightRef}
        position={[-0.1, 0, 0]}
        angle={0.55}
        penumbra={0.4}
        intensity={4}
        distance={18}
        color="#D6E6FF"
      />
    </group>
  )
}

function CargoBox() {
  return (
    <mesh position={[-0.85, ROOF.y + 0.35, 0]} castShadow>
      <boxGeometry args={[1.4, 0.4, 0.85]} />
      <meshStandardMaterial color="#1E2226" metalness={0.25} roughness={0.55} />
    </mesh>
  )
}

function SolarPanel() {
  return (
    <group position={[-0.85, ROOF.y + 0.16, 0]}>
      <mesh castShadow>
        <boxGeometry args={[1.5, 0.03, 0.9]} />
        <meshStandardMaterial color="#1A2744" metalness={0.7} roughness={0.25} />
      </mesh>
      {/* Grid lines */}
      {[-0.5, -0.25, 0, 0.25, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.02, 0]}>
          <boxGeometry args={[0.01, 0.005, 0.88]} />
          <meshStandardMaterial color="#2A3A5A" />
        </mesh>
      ))}
    </group>
  )
}
