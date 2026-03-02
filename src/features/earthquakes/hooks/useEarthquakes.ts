import { useQuery } from '@tanstack/react-query'
import { fetchEarthquakes } from '../services/usgsApi'
import { Period } from '@/lib/types'

export const useEarthquakes = (period: Period) => {
  return useQuery({
    queryKey: ['earthquakes', period],
    queryFn: () => fetchEarthquakes(period),
    staleTime: 60 * 1000,
    refetchInterval: 60 * 1000,
  })
}
