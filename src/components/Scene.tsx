import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  OrbitControls,
  PerspectiveCamera,
} from '@react-three/drei'
import * as THREE from 'three'
import { Truck } from './truck/Truck'

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <circleGeometry args={[14, 64]} />
      <meshStandardMaterial color="#24262B" metalness={0.12} roughness={0.88} />
    </mesh>
  )
}

function RingMark() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      <ringGeometry args={[3.2, 3.35, 64]} />
      <meshBasicMaterial color="#C45C26" transparent opacity={0.35} />
    </mesh>
  )
}

function AmbientDust() {
  const ref = useRef<THREE.Points>(null)
  const positions = useRef<Float32Array>(null!)

  if (!positions.current) {
    const count = 100
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = Math.random() * 5 + 0.5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    positions.current = arr
  }

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.015
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#B8C0C8"
        transparent
        opacity={0.28}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

export function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      style={{ width: '100%', height: '100%', touchAction: 'none' }}
    >
      <color attach="background" args={['#16191E']} />
      <fog attach="fog" args={['#16191E', 12, 30]} />

      {/* Bias camera left so the truck clears the right panel */}
      <PerspectiveCamera makeDefault position={[5.8, 2.9, 8.2]} fov={36} />
      <OrbitControls
        makeDefault
        enablePan={false}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={5}
        maxDistance={14}
        target={[-0.6, 0.95, 0]}
        enableDamping
        dampingFactor={0.06}
      />

      {/* Cooler key light so Lunar Rock stays gray-green */}
      <ambientLight intensity={0.42} color="#D8DEE6" />
      <directionalLight
        castShadow
        position={[5, 11, 5]}
        intensity={1.35}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={30}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        color="#E8EEF5"
      />
      <directionalLight position={[-6, 5, -4]} intensity={0.55} color="#9BB0C8" />
      <spotLight
        position={[-1, 9, 2]}
        angle={0.55}
        penumbra={0.85}
        intensity={0.9}
        color="#F0F4F8"
        castShadow
      />

      <Suspense fallback={null}>
        <Environment preset="warehouse" environmentIntensity={0.28} />
        <group position={[-0.85, 0, 0]}>
          <Truck />
        </group>
        <Ground />
        <RingMark />
        <AmbientDust />
        <ContactShadows
          position={[0, 0.02, 0]}
          opacity={0.5}
          scale={14}
          blur={2.5}
          far={6}
        />
      </Suspense>
    </Canvas>
  )
}
