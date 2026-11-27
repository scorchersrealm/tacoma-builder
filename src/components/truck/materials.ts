import { LUNAR_ROCK, LUNAR_ROCK_DARK, STEEL, BLACK_MATTE, RUBBER } from '../../data/catalog'

export const bodyMat = {
  color: LUNAR_ROCK,
  metalness: 0.42,
  roughness: 0.48,
}

export const bodyDarkMat = {
  color: LUNAR_ROCK_DARK,
  metalness: 0.4,
  roughness: 0.52,
}

export const plasticMat = {
  color: BLACK_MATTE,
  metalness: 0.12,
  roughness: 0.78,
}

export const overfenderMat = {
  color: '#1B1D1F',
  metalness: 0.08,
  roughness: 0.88,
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
  color: '#6A8498',
  metalness: 0.85,
  roughness: 0.06,
  transparent: true,
  opacity: 0.38,
}

export const chromeMat = {
  color: '#C8CCD0',
  metalness: 1,
  roughness: 0.12,
}

export const grilleMat = {
  color: '#2A2C2E',
  metalness: 0.35,
  roughness: 0.55,
}

export const wheelColors: Record<string, string> = {
  stock: '#B8BCC0',
  bronze: '#8B6914',
  beadlock: '#1C1E20',
  gunmetal: '#5A5E64',
}
