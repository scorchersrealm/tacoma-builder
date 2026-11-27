import { LUNAR_ROCK, LUNAR_ROCK_DARK, STEEL, BLACK_MATTE, RUBBER, GLASS } from '../../data/catalog'

export const bodyMat = {
  color: LUNAR_ROCK,
  metalness: 0.48,
  roughness: 0.42,
}

export const bodyDarkMat = {
  color: LUNAR_ROCK_DARK,
  metalness: 0.45,
  roughness: 0.48,
}

export const plasticMat = {
  color: BLACK_MATTE,
  metalness: 0.15,
  roughness: 0.75,
}

export const steelMat = {
  color: STEEL,
  metalness: 0.85,
  roughness: 0.32,
}

export const rubberMat = {
  color: RUBBER,
  metalness: 0.05,
  roughness: 0.92,
}

export const glassMat = {
  color: GLASS,
  metalness: 0.9,
  roughness: 0.08,
  transparent: true,
  opacity: 0.45,
}

export const chromeMat = {
  color: '#C8CCD0',
  metalness: 1,
  roughness: 0.12,
}

export const wheelColors: Record<string, string> = {
  stock: '#B0B4B8',
  bronze: '#8B6914',
  beadlock: '#1C1E20',
  gunmetal: '#5A5E64',
}
