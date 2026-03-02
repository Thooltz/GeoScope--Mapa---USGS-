import { Earthquake } from './types'
import { Theme } from '../styles/theme'

export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  }).format(date)
}

export const formatDepth = (depth: number): string => {
  if (depth < 1) {
    return `${(depth * 1000).toFixed(0)} m`
  }
  return `${depth.toFixed(2)} km`
}

export const getMagnitudeColor = (magnitude: number, theme: Theme): string => {
  if (magnitude < 2.5) return theme.colors.magnitude.low
  if (magnitude < 5) return theme.colors.magnitude.medium
  return theme.colors.magnitude.high
}

export const getMagnitudeLabel = (magnitude: number): string => {
  if (magnitude < 2.5) return 'Baixo'
  if (magnitude < 5) return 'Médio'
  return 'Alto'
}

export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export const filterEarthquakes = (
  earthquakes: Earthquake[],
  filters: {
    minMagnitude: number
    searchText: string
    onlyStrong: boolean
  }
): Earthquake[] => {
  return earthquakes.filter((eq) => {
    if (filters.onlyStrong && eq.magnitude < 5.0) return false
    if (eq.magnitude < filters.minMagnitude) return false
    if (
      filters.searchText &&
      !eq.place.toLowerCase().includes(filters.searchText.toLowerCase())
    ) {
      return false
    }
    return true
  })
}

export const sortEarthquakes = (
  earthquakes: Earthquake[],
  field: 'magnitude' | 'time',
  order: 'asc' | 'desc'
): Earthquake[] => {
  const sorted = [...earthquakes].sort((a, b) => {
    if (field === 'magnitude') {
      return a.magnitude - b.magnitude
    }
    return a.time - b.time
  })

  return order === 'desc' ? sorted.reverse() : sorted
}

export const calculateStats = (earthquakes: Earthquake[]) => {
  if (earthquakes.length === 0) {
    return {
      total: 0,
      maxMagnitude: 0,
      avgMagnitude: 0,
    }
  }

  const magnitudes = earthquakes.map((eq) => eq.magnitude)
  const maxMagnitude = Math.max(...magnitudes)
  const avgMagnitude =
    magnitudes.reduce((sum, mag) => sum + mag, 0) / magnitudes.length

  return {
    total: earthquakes.length,
    maxMagnitude,
    avgMagnitude,
  }
}

export const getMagnitudeDistribution = (
  earthquakes: Earthquake[]
): Array<{ range: string; count: number }> => {
  const ranges = [
    { min: 0, max: 2.5, label: '0 - 2.5' },
    { min: 2.5, max: 5, label: '2.5 - 5' },
    { min: 5, max: 7, label: '5 - 7' },
    { min: 7, max: Infinity, label: '7+' },
  ]

  return ranges.map((range) => ({
    range: range.label,
    count: earthquakes.filter(
      (eq) => eq.magnitude >= range.min && eq.magnitude < range.max
    ).length,
  }))
}
