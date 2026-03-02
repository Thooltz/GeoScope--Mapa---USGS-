import axios from 'axios'
import { USGSGeoJSON, Earthquake, Period } from '@/lib/types'

const API_BASE_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary'

const periodToEndpoint: Record<Period, string> = {
  '1hour': `${API_BASE_URL}/all_hour.geojson`,
  '24hours': `${API_BASE_URL}/all_day.geojson`,
  '7days': `${API_BASE_URL}/all_week.geojson`,
}

export const fetchEarthquakes = async (
  period: Period
): Promise<Earthquake[]> => {
  try {
    const response = await axios.get<USGSGeoJSON>(periodToEndpoint[period])
    const { features } = response.data

    return features.map((feature) => ({
      id: feature.id,
      place: feature.properties.place,
      magnitude: feature.properties.mag || 0,
      time: feature.properties.time,
      url: feature.properties.url,
      coordinates: [
        feature.geometry.coordinates[0],
        feature.geometry.coordinates[1],
        feature.geometry.coordinates[2],
      ],
    }))
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        `Erro ao buscar terremotos: ${error.message || 'Erro desconhecido'}`
      )
    }
    throw new Error('Erro desconhecido ao buscar terremotos')
  }
}
