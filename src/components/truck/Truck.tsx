import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TruckBody } from './TruckBody'
import { Wheels } from './Wheels'
import { BedRack } from './BedRack'
import { RoofRack } from './RoofRack'
import { Bumpers } from './Bumpers'
import { useConfigStore } from '../../store/configStore'
import type { CategoryId } from '../../data/catalog'

export function Truck() {
  const group = useRef<THREE.Group>(null)
  const selections = useConfigStore((s) => s.selections)
  const hoveredPart = useConfigStore((s) => s.hoveredPart)
  const setActiveCategory = useConfigStore((s) => s.setActiveCategory)
  const setHoveredPart = useConfigStore((s) => s.setHoveredPart)

  // Only glow on hover so selected parts don't stay wrapped in orange boxes
  const isHot = (id: CategoryId) => hoveredPart === id

  useFrame((state) => {
    if (!group.current) return
    // Subtle idle settle — very slight breathe
    const t = state.clock.elapsedTime
    group.current.position.y = Math.sin(t * 0.6) * 0.008
  })

  const onPartClick = (id: CategoryId) => setActiveCategory(id)
  const onPartHover = (id: CategoryId | null) => setHoveredPart(id)

  return (
    <group ref={group} position={[0, 0, 0]} rotation={[0, Math.PI * 0.18, 0]}>
      <TruckBody
        bedCover={selections.bedCover}
        sideSteps={selections.sideSteps}
        onPartClick={onPartClick}
        onPartHover={onPartHover}
        coverHighlighted={isHot('bedCover')}
        stepsHighlighted={isHot('sideSteps')}
      />
      <Wheels
        style={selections.wheels}
        onPartClick={onPartClick}
        onPartHover={onPartHover}
        highlighted={isHot('wheels')}
      />
      <BedRack
        style={selections.bedRack}
        attachment={selections.bedAttachment}
        onPartClick={onPartClick}
        onPartHover={onPartHover}
        highlighted={isHot('bedRack')}
        attachmentHighlighted={isHot('bedAttachment')}
      />
      <RoofRack
        style={selections.roofRack}
        attachment={selections.roofAttachment}
        onPartClick={onPartClick}
        onPartHover={onPartHover}
        highlighted={isHot('roofRack')}
        attachmentHighlighted={isHot('roofAttachment')}
      />
      <Bumpers
        front={selections.frontBumper}
        rear={selections.rearBumper}
        onPartClick={onPartClick}
        onPartHover={onPartHover}
        frontHighlighted={isHot('frontBumper')}
        rearHighlighted={isHot('rearBumper')}
      />
    </group>
  )
}
