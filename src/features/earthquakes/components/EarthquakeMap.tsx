import { useEffect, useRef, useState, useMemo, memo } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styled from 'styled-components'
import { useTheme } from 'styled-components'
import { Earthquake } from '@/lib/types'
import { formatDate, formatDepth, getMagnitudeColor, getMagnitudeLabel } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { MapLegend } from './MapLegend'
import { CustomZoomControls } from './ZoomControls'

const MapWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;
  
  .leaflet-container {
    height: 100% !important;
    width: 100% !important;
    z-index: 1;
  }
`

const LocationButton = styled(Button)`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  z-index: 1000;
  box-shadow: ${(props) => props.theme.shadows.lg};
  background: ${(props) => props.theme.colors.primary};
  color: white;

  &:hover {
    background: ${(props) => props.theme.colors.primary};
    opacity: 0.9;
    transform: translateY(-2px);
  }
`

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const createCustomIcon = (magnitude: number, color: string, currentZoom: number = 2) => {
  // Tamanho do marker baseado na magnitude e zoom
  // Markers ficam maiores em zoom maior para melhor visualização
  const baseSize = magnitude < 2.5 ? 20 : magnitude < 5 ? 28 : 36
  const zoomMultiplier = Math.max(1, currentZoom / 5) // Aumenta com o zoom
  const size = Math.min(baseSize * zoomMultiplier, 50) // Limite máximo de 50px
  const borderWidth = magnitude < 2.5 ? 2 : magnitude < 5 ? 3 : 4
  
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: ${color};
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      border: ${borderWidth}px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: ${magnitude >= 5 ? Math.max(10, size * 0.3) + 'px' : '0px'};
      color: white;
      text-shadow: 0 1px 3px rgba(0,0,0,0.7);
      cursor: pointer;
      transition: transform 0.2s;
    ">${magnitude >= 5 ? magnitude.toFixed(1) : ''}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

interface MapControllerProps {
  center: [number, number]
  zoom: number
  earthquake?: Earthquake
}

const MapController = ({ center, zoom, earthquake }: MapControllerProps) => {
  const map = useMap()
  const isUserInteractingRef = useRef(false)
  const lastEarthquakeIdRef = useRef<string | null>(null)
  const lastCenterRef = useRef<[number, number] | null>(null)

  useEffect(() => {
    // Detectar quando o usuário está interagindo com o mapa
    let interactionTimeout: NodeJS.Timeout | null = null

    const handleInteractionStart = () => {
      isUserInteractingRef.current = true
      if (interactionTimeout) {
        clearTimeout(interactionTimeout)
        interactionTimeout = null
      }
    }

    const handleInteractionEnd = () => {
      // Resetar após um delay maior para permitir interações contínuas
      interactionTimeout = setTimeout(() => {
        isUserInteractingRef.current = false
      }, 500)
    }

    map.on('zoomstart', handleInteractionStart)
    map.on('dragstart', handleInteractionStart)
    map.on('movestart', handleInteractionStart)
    map.on('zoomend', handleInteractionEnd)
    map.on('dragend', handleInteractionEnd)
    map.on('moveend', handleInteractionEnd)

    return () => {
      if (interactionTimeout) {
        clearTimeout(interactionTimeout)
      }
      map.off('zoomstart', handleInteractionStart)
      map.off('dragstart', handleInteractionStart)
      map.off('movestart', handleInteractionStart)
      map.off('zoomend', handleInteractionEnd)
      map.off('dragend', handleInteractionEnd)
      map.off('moveend', handleInteractionEnd)
    }
  }, [map])

  useEffect(() => {
    // Só atualizar se o usuário não estiver interagindo
    if (isUserInteractingRef.current) {
      return
    }

    if (earthquake) {
      // Só atualizar se for um terremoto diferente
      if (lastEarthquakeIdRef.current !== earthquake.id) {
        lastEarthquakeIdRef.current = earthquake.id
        const targetZoom = Math.max(zoom, 8)
        map.setView(
          [earthquake.coordinates[1], earthquake.coordinates[0]],
          targetZoom,
          {
            animate: true,
            duration: 0.5,
          }
        )
      }
    } else {
      // Não resetar o centro automaticamente se não houver terremoto selecionado
      // Isso permite que o usuário navegue livremente
      lastEarthquakeIdRef.current = null
    }
  }, [map, zoom, earthquake])

  return null
}

interface EarthquakeMarkerProps {
  earthquake: Earthquake
  theme: any
  onMarkerClick?: (earthquake: Earthquake) => void
}

const EarthquakeMarker = memo(
  ({ earthquake, theme, onMarkerClick }: EarthquakeMarkerProps) => {
    const map = useMap()
    const [zoom, setZoom] = useState(map.getZoom())

    useEffect(() => {
      const updateZoom = () => {
        setZoom(map.getZoom())
      }
      map.on('zoomend', updateZoom)
      return () => {
        map.off('zoomend', updateZoom)
      }
    }, [map])

    const color = useMemo(
      () => getMagnitudeColor(earthquake.magnitude, theme),
      [earthquake.magnitude, theme]
    )
    const icon = useMemo(
      () => createCustomIcon(earthquake.magnitude, color, zoom),
      [earthquake.magnitude, color, zoom]
    )

    return (
      <Marker
        position={[earthquake.coordinates[1], earthquake.coordinates[0]]}
        icon={icon}
        eventHandlers={{
          click: () => {
            onMarkerClick?.(earthquake)
          },
        }}
      >
        <Popup>
          <div style={{ minWidth: '240px', maxWidth: '300px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.75rem',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: color,
                  border: '2px solid white',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
                }}
              />
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    margin: 0,
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: '#1e293b',
                  }}
                >
                  {earthquake.place}
                </h3>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: '0.5rem 1rem',
                fontSize: '0.875rem',
                marginBottom: '0.75rem',
              }}
            >
              <strong style={{ color: '#64748b' }}>Magnitude:</strong>
              <span style={{ fontWeight: 600, color: color }}>
                M {earthquake.magnitude.toFixed(1)} ({getMagnitudeLabel(earthquake.magnitude)})
              </span>

              <strong style={{ color: '#64748b' }}>Profundidade:</strong>
              <span>{formatDepth(earthquake.coordinates[2])}</span>

              <strong style={{ color: '#64748b' }}>Data:</strong>
              <span>{formatDate(earthquake.time)}</span>
            </div>

            <a
              href={earthquake.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                marginTop: '0.5rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#2563eb',
                color: 'white',
                borderRadius: '0.375rem',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1d4ed8'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2563eb'
              }}
            >
              Ver detalhes no USGS →
            </a>
          </div>
        </Popup>
      </Marker>
    )
  }
)

EarthquakeMarker.displayName = 'EarthquakeMarker'

interface EarthquakeMarkersProps {
  earthquakes: Earthquake[]
  theme: any
  onMarkerClick?: (earthquake: Earthquake) => void
}

const EarthquakeMarkers = memo(
  ({ earthquakes, theme, onMarkerClick }: EarthquakeMarkersProps) => {
    return (
      <>
        {earthquakes.map((earthquake) => (
          <EarthquakeMarker
            key={earthquake.id}
            earthquake={earthquake}
            theme={theme}
            onMarkerClick={onMarkerClick}
          />
        ))}
      </>
    )
  }
)

EarthquakeMarkers.displayName = 'EarthquakeMarkers'

interface EarthquakeMapProps {
  earthquakes: Earthquake[]
  activeEarthquake: Earthquake | null
  onMarkerClick?: (earthquake: Earthquake) => void
}

export const EarthquakeMap = ({
  earthquakes,
  activeEarthquake,
  onMarkerClick,
}: EarthquakeMapProps) => {
  const theme = useTheme()
  const [userLocation, setUserLocation] = useState<[number, number] | null>(
    null
  )
  const [locationError, setLocationError] = useState<string | null>(null)
  const mapRef = useRef<L.Map | null>(null)

  const defaultCenter: [number, number] = [20, 0]
  const defaultZoom = 2

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocalização não suportada pelo navegador')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setUserLocation([latitude, longitude])
        setLocationError(null)
      },
      (error) => {
        setLocationError(
          error.message === 'User denied Geolocation'
            ? 'Localização negada pelo usuário'
            : 'Erro ao obter localização'
        )
      }
    )
  }

  return (
    <MapWrapper>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        minZoom={2}
        maxZoom={18}
        zoomControl={true}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        touchZoom={true}
        dragging={true}
        keyboard={true}
        zoomSnap={0.25}
        zoomDelta={1}
        wheelPxPerZoomLevel={60}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          maxNativeZoom={19}
        />
        <ZoomControl position="topright" />
        <CustomZoomControls />
        <MapController
          center={userLocation || defaultCenter}
          zoom={userLocation ? 8 : defaultZoom}
          earthquake={activeEarthquake || undefined}
        />
        <EarthquakeMarkers
          earthquakes={earthquakes}
          theme={theme}
          onMarkerClick={onMarkerClick}
        />
        {userLocation && (
          <Marker position={userLocation}>
            <Popup>Sua localização</Popup>
          </Marker>
        )}
      </MapContainer>
      <MapLegend />
      <LocationButton onClick={handleGetLocation} size="sm">
        📍 Minha localização
      </LocationButton>
      {locationError && (
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: '#ef4444',
            color: 'white',
            padding: '0.75rem 1rem',
            borderRadius: '0.5rem',
            zIndex: 1000,
            fontSize: '0.875rem',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            maxWidth: '300px',
          }}
        >
          ⚠️ {locationError}
        </div>
      )}
    </MapWrapper>
  )
}
