export type CategoryId =
  | 'bedRack'
  | 'roofRack'
  | 'wheels'
  | 'frontBumper'
  | 'rearBumper'
  | 'bedAttachment'
  | 'roofAttachment'
  | 'sideSteps'
  | 'bedCover'

export interface PartOption {
  id: string
  name: string
  description: string
  price: number
}

export interface Category {
  id: CategoryId
  label: string
  shortLabel: string
  options: PartOption[]
}

/** Toyota Lunar Rock — cool gray-green, not warm beige */
export const LUNAR_ROCK = '#A7AAA0'
export const LUNAR_ROCK_DARK = '#7E8178'
export const ACCENT = '#C45C26'
export const STEEL = '#4A4E52'
export const BLACK_MATTE = '#1A1C1E'
export const RUBBER = '#222426'
export const GLASS = '#8BA8C4'

export const CATEGORIES: Category[] = [
  {
    id: 'bedRack',
    label: 'Bed Rack',
    shortLabel: 'Bed',
    options: [
      {
        id: 'none',
        name: 'No Rack',
        description: 'Clean long bed, ready for cargo.',
        price: 0,
      },
      {
        id: 'overland',
        name: 'Overland Hoop',
        description: 'Tubular hoop rack with crossbar — classic trail setup.',
        price: 890,
      },
      {
        id: 'platform',
        name: 'Flat Platform',
        description: 'Full-length aluminum deck for tents and recovery gear.',
        price: 1240,
      },
      {
        id: 'utility',
        name: 'Utility Bars',
        description: 'Low-profile adjustable bars that clear the cab.',
        price: 620,
      },
    ],
  },
  {
    id: 'roofRack',
    label: 'Roof Rack',
    shortLabel: 'Roof',
    options: [
      {
        id: 'none',
        name: 'No Rack',
        description: 'Factory roof rails only.',
        price: 0,
      },
      {
        id: 'crossbars',
        name: 'Low-Profile Bars',
        description: 'Slim aero crossbars for light cargo.',
        price: 380,
      },
      {
        id: 'basket',
        name: 'Expedition Basket',
        description: 'Welded basket for soft bags and recovery boards.',
        price: 950,
      },
      {
        id: 'platform',
        name: 'Roof Platform',
        description: 'Solid roof deck with light-bar mounts.',
        price: 1180,
      },
    ],
  },
  {
    id: 'wheels',
    label: 'Wheels & Tires',
    shortLabel: 'Wheels',
    options: [
      {
        id: 'stock',
        name: 'Stock 17″ Silver',
        description: 'Factory alloy with all-season tires.',
        price: 0,
      },
      {
        id: 'bronze',
        name: 'TRD-Style Bronze',
        description: '17″ bronze face with all-terrain rubber.',
        price: 1680,
      },
      {
        id: 'beadlock',
        name: 'Black Beadlock',
        description: 'Simulated beadlock rings for serious air-down runs.',
        price: 2400,
      },
      {
        id: 'gunmetal',
        name: 'Gunmetal Off-Road',
        description: 'Deep gunmetal wheels with aggressive A/T tires.',
        price: 1950,
      },
    ],
  },
  {
    id: 'frontBumper',
    label: 'Front Bumper',
    shortLabel: 'Front',
    options: [
      {
        id: 'stock',
        name: 'Stock Bumper',
        description: 'Factory painted Lunar Rock bumper.',
        price: 0,
      },
      {
        id: 'steel',
        name: 'Steel Winch Bumper',
        description: 'Full steel with winch cradle and D-rings.',
        price: 1450,
      },
      {
        id: 'hybrid',
        name: 'OEM Hybrid',
        description: 'OEM-look cover with steel lower guard.',
        price: 980,
      },
    ],
  },
  {
    id: 'rearBumper',
    label: 'Rear Bumper',
    shortLabel: 'Rear',
    options: [
      {
        id: 'stock',
        name: 'Stock Bumper',
        description: 'Factory rear bumper with hitch receiver.',
        price: 0,
      },
      {
        id: 'steel',
        name: 'Steel Step Bumper',
        description: 'Heavy steel with integrated steps.',
        price: 1100,
      },
      {
        id: 'swingout',
        name: 'Swing-Out Carrier',
        description: 'Tire carrier swing-out with dual jerry mounts.',
        price: 1650,
      },
    ],
  },
  {
    id: 'bedAttachment',
    label: 'Bed Attachments',
    shortLabel: 'Bed Gear',
    options: [
      {
        id: 'none',
        name: 'None',
        description: 'Empty rack — add gear later.',
        price: 0,
      },
      {
        id: 'awning',
        name: 'Side Awning',
        description: '6.5′ awning cassette mounted to the bed rack.',
        price: 420,
      },
      {
        id: 'hiLift',
        name: 'High-Lift Jack',
        description: 'Jack + mount brackets on the hoop upright.',
        price: 185,
      },
      {
        id: 'boards',
        name: 'Recovery Boards',
        description: 'Pair of traction boards strapped to the rack.',
        price: 160,
      },
      {
        id: 'jerry',
        name: 'Jerry Cans',
        description: 'Dual fuel cans on the rear hoop.',
        price: 140,
      },
    ],
  },
  {
    id: 'roofAttachment',
    label: 'Roof Attachments',
    shortLabel: 'Roof Gear',
    options: [
      {
        id: 'none',
        name: 'None',
        description: 'Clear roof for now.',
        price: 0,
      },
      {
        id: 'lightbar',
        name: '50″ Light Bar',
        description: 'LED light bar across the front of the rack.',
        price: 320,
      },
      {
        id: 'cargoBox',
        name: 'Cargo Box',
        description: 'Weatherproof rooftop box for soft gear.',
        price: 550,
      },
      {
        id: 'solar',
        name: 'Solar Panel',
        description: '100W panel for fridge and charging.',
        price: 390,
      },
    ],
  },
  {
    id: 'sideSteps',
    label: 'Side Steps',
    shortLabel: 'Steps',
    options: [
      {
        id: 'none',
        name: 'None',
        description: 'No running boards.',
        price: 0,
      },
      {
        id: 'rails',
        name: 'Tube Rails',
        description: 'Powder-coated tube side steps.',
        price: 480,
      },
      {
        id: 'rock',
        name: 'Rock Sliders',
        description: 'Welded steel sliders with step pads.',
        price: 890,
      },
    ],
  },
  {
    id: 'bedCover',
    label: 'Bed Cover',
    shortLabel: 'Cover',
    options: [
      {
        id: 'none',
        name: 'Open Bed',
        description: 'Open long bed for maximum cargo height.',
        price: 0,
      },
      {
        id: 'tonneau',
        name: 'Soft Tonneau',
        description: 'Roll-up soft cover, rack-compatible.',
        price: 340,
      },
      {
        id: 'hardfold',
        name: 'Hard Fold',
        description: 'Tri-fold hard cover in matte black.',
        price: 780,
      },
    ],
  },
]

export const DEFAULT_SELECTIONS: Record<CategoryId, string> = {
  bedRack: 'none',
  roofRack: 'none',
  wheels: 'stock',
  frontBumper: 'stock',
  rearBumper: 'stock',
  bedAttachment: 'none',
  roofAttachment: 'none',
  sideSteps: 'none',
  bedCover: 'none',
}

export function getOption(categoryId: CategoryId, optionId: string): PartOption {
  const cat = CATEGORIES.find((c) => c.id === categoryId)!
  return cat.options.find((o) => o.id === optionId) ?? cat.options[0]
}

export function getCategory(categoryId: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === categoryId)!
}
