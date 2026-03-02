export type Period = '1hour' | '24hours' | '7days'

export interface Earthquake {
  id: string
  place: string
  magnitude: number
  time: number
  url: string
  coordinates: [lng: number, lat: number, depth: number]
}

export interface USGSGeoJSON {
  type: string
  metadata: {
    generated: number
    url: string
    title: string
    status: number
    api: string
    count: number
  }
  features: Array<{
    type: string
    properties: {
      mag: number
      place: string
      time: number
      updated: number
      tz: number | null
      url: string
      detail: string
      felt: number | null
      cdi: number | null
      mmi: number | null
      alert: string | null
      status: string
      tsunami: number
      sig: number
      net: string
      code: string
      ids: string
      sources: string
      types: string
      nst: number | null
      dmin: number | null
      rms: number
      gap: number | null
      magType: string
      type: string
      title: string
    }
    geometry: {
      type: string
      coordinates: [lng: number, lat: number, depth: number]
    }
    id: string
  }>
}

export type SortField = 'magnitude' | 'time'
export type SortOrder = 'asc' | 'desc'
