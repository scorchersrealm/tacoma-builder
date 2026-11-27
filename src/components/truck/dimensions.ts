/**
 * Shared layout for a 2023 Tacoma Double Cab + 6' long bed.
 * X+: rearward, Y+: up, Z+: left (driver side in LHD visual).
 * Units ≈ meters scaled for the showroom scene.
 */
export const D = {
  // Overall
  length: 5.55,
  width: 1.92,
  halfW: 0.96,

  // Ride height / axles (long-bed wheelbase ~140.6")
  frontAxle: -1.72,
  rearAxle: 1.78,
  wheelY: 0.48,
  track: 0.92,

  // Cab (Double Cab / Full Cab)
  cabFront: -2.05,
  cabRear: 0.28,
  cabLowerY: 0.55,
  cabBeltY: 1.18,
  cabRoofY: 1.88,
  cabWidth: 1.82,

  // Hood / nose
  bumperFront: -2.72,
  grilleX: -2.58,
  hoodRear: -1.55,
  hoodY: 1.22,

  // Long bed (~6')
  bedFront: 0.28,
  bedRear: 2.55,
  bedFloorY: 0.78,
  bedRailY: 1.38,
  bedInnerW: 1.55,
  bedOuterW: 1.78,

  // Racks
  roofY: 1.9,
  bedRackY: 1.42,
} as const
