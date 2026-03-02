import styled from 'styled-components'
import { useState, useEffect } from 'react'
import { useTheme } from 'styled-components'
import { Earthquake, Period, SortField, SortOrder } from '@/lib/types'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Card } from '../ui/Card'
import { Loading } from '../ui/Loading'
import { EmptyState } from '../ui/EmptyState'
import { ErrorState } from '../ui/ErrorState'
import { InfoCard } from '../ui/InfoCard'
import { useDebounce } from '@/features/earthquakes/hooks/useDebounce'
import {
  filterEarthquakes,
  sortEarthquakes,
  formatDate,
  getMagnitudeColor,
  getMagnitudeLabel,
  formatDepth,
} from '@/lib/utils'

const SidebarContainer = styled.aside<{ $isOpen: boolean }>`
  width: 400px;
  height: calc(100vh - 64px);
  margin-top: 64px;
  background: ${(props) => props.theme.colors.background};
  border-right: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: fixed;
  left: 0;
  top: 0;
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    width: 100%;
    transform: translateX(${(props) => (props.$isOpen ? '0' : '-100%')});
    z-index: 999;
    box-shadow: ${(props) => props.theme.shadows.lg};
  }
`

const SidebarHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
`

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
  display: flex;
  align-items: center;
  gap: 0.25rem;
`

const HelpText = styled.span`
  font-size: 0.75rem;
  color: ${(props) => props.theme.colors.textSecondary};
  font-weight: 400;
  margin-top: 0.25rem;
`

const ToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const ToggleLabel = styled.label`
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const SidebarContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
`

const SortControls = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
`

const EarthquakeList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

const EarthquakeItem = styled(Card)<{ $isActive?: boolean }>`
  padding: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid
    ${(props) =>
      props.$isActive ? props.theme.colors.primary : 'transparent'};
  background: ${(props) =>
    props.$isActive
      ? props.theme.colors.primary + '10'
      : props.theme.colors.surface};

  &:hover {
    transform: translateX(4px);
    box-shadow: ${(props) => props.theme.shadows.md};
  }
`

const EarthquakeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`

const MagnitudeBadge = styled.span<{ $magnitude: number }>`
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-weight: 600;
  font-size: 0.875rem;
  background: ${(props) =>
    getMagnitudeColor(props.$magnitude, props.theme) + '20'};
  color: ${(props) => getMagnitudeColor(props.$magnitude, props.theme)};
`

const PlaceText = styled.p`
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 0.25rem;
  font-size: 0.875rem;
`

const TimeText = styled.p`
  font-size: 0.75rem;
  color: ${(props) => props.theme.colors.textSecondary};
`

const MobileToggle = styled(Button)`
  position: fixed;
  bottom: 1rem;
  left: 1rem;
  z-index: 1001;
  display: none;

  @media (max-width: 768px) {
    display: block;
  }
`

interface SidebarProps {
  earthquakes: Earthquake[] | undefined
  isLoading: boolean
  error: Error | null
  onRetry: () => void
  period: Period
  onPeriodChange: (period: Period) => void
  onEarthquakeClick: (earthquake: Earthquake) => void
  activeEarthquakeId: string | null
  onFilteredChange?: (filtered: Earthquake[]) => void
}

export const Sidebar = ({
  earthquakes,
  isLoading,
  error,
  onRetry,
  period,
  onPeriodChange,
  onEarthquakeClick,
  activeEarthquakeId,
  onFilteredChange,
}: SidebarProps) => {
  const theme = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [minMagnitude, setMinMagnitude] = useState(0)
  const [searchText, setSearchText] = useState('')
  const [onlyStrong, setOnlyStrong] = useState(false)
  const [sortField, setSortField] = useState<SortField>('time')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  const debouncedSearch = useDebounce(searchText, 300)

  const filtered = earthquakes
    ? filterEarthquakes(earthquakes, {
        minMagnitude,
        searchText: debouncedSearch,
        onlyStrong,
      })
    : []

  const sorted = sortEarthquakes(filtered, sortField, sortOrder)

  useEffect(() => {
    if (onFilteredChange) {
      onFilteredChange(filtered)
    }
  }, [filtered, onFilteredChange])

  return (
    <>
      <MobileToggle onClick={() => setIsOpen(!isOpen)} size="sm">
        {isOpen ? '✕' : '☰'}
      </MobileToggle>
      <SidebarContainer $isOpen={isOpen}>
        <SidebarHeader>
          <InfoCard title="Como usar" icon="💡">
            Clique nos pontos do mapa ou nos itens da lista para ver detalhes. Use os filtros abaixo para encontrar terremotos específicos.
          </InfoCard>

          <FilterGroup>
            <Label htmlFor="period">
              📅 Período
            </Label>
            <Select
              id="period"
              value={period}
              onChange={(e) => onPeriodChange(e.target.value as Period)}
              aria-label="Selecione o período de tempo"
            >
              <option value="1hour">Última hora</option>
              <option value="24hours">Últimas 24 horas</option>
              <option value="7days">Últimos 7 dias</option>
            </Select>
            <HelpText>Escolha quantos dias de dados visualizar</HelpText>
          </FilterGroup>

          <FilterGroup>
            <Label htmlFor="magnitude">
              📊 Magnitude mínima
            </Label>
            <Select
              id="magnitude"
              value={minMagnitude}
              onChange={(e) => setMinMagnitude(Number(e.target.value))}
              aria-label="Filtre por magnitude mínima"
            >
              <option value={0}>Todas as magnitudes</option>
              <option value={1}>≥ 1.0 (Muito leve)</option>
              <option value={2}>≥ 2.0 (Leve)</option>
              <option value={3}>≥ 3.0 (Pequeno)</option>
              <option value={4}>≥ 4.0 (Moderado)</option>
              <option value={5}>≥ 5.0 (Forte)</option>
            </Select>
            <HelpText>Filtre terremotos por intensidade mínima</HelpText>
          </FilterGroup>

          <FilterGroup>
            <Label htmlFor="search">
              🔍 Buscar local
            </Label>
            <Input
              id="search"
              type="text"
              placeholder="Ex: California, Japão, Chile..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              aria-label="Busque terremotos por localização"
            />
            <HelpText>Digite o nome de um país ou região</HelpText>
          </FilterGroup>

          <ToggleContainer>
            <ToggleLabel>
              <input
                type="checkbox"
                checked={onlyStrong}
                onChange={(e) => setOnlyStrong(e.target.checked)}
                aria-label="Mostrar apenas terremotos fortes"
              />
              ⚠️ Somente terremotos fortes (≥ 5.0)
            </ToggleLabel>
          </ToggleContainer>

          <FilterGroup>
            <Label>🔄 Ordenar por</Label>
            <SortControls>
              <Select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as SortField)}
                aria-label="Campo para ordenação"
              >
                <option value="magnitude">Magnitude</option>
                <option value="time">Data/Hora</option>
              </Select>
              <Button
                onClick={() =>
                  setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))
                }
                variant="outline"
                size="sm"
                aria-label={`Ordenar ${sortOrder === 'asc' ? 'decrescente' : 'crescente'}`}
                title={sortOrder === 'asc' ? 'Ordenar decrescente' : 'Ordenar crescente'}
              >
                {sortOrder === 'asc' ? '↑ Crescente' : '↓ Decrescente'}
              </Button>
            </SortControls>
          </FilterGroup>
        </SidebarHeader>

        <SidebarContent>
          {isLoading && <Loading />}
          {error && <ErrorState onRetry={onRetry} />}
          {!isLoading && !error && sorted.length === 0 && <EmptyState />}
          {!isLoading && !error && sorted.length > 0 && (
            <EarthquakeList>
              {sorted.map((earthquake) => (
                <EarthquakeItem
                  key={earthquake.id}
                  $isActive={activeEarthquakeId === earthquake.id}
                  onClick={() => onEarthquakeClick(earthquake)}
                  onMouseEnter={() => {}}
                >
                  <EarthquakeHeader>
                    <MagnitudeBadge $magnitude={earthquake.magnitude}>
                      M {earthquake.magnitude.toFixed(1)}
                    </MagnitudeBadge>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        color: getMagnitudeColor(earthquake.magnitude, theme),
                        fontWeight: 500,
                      }}
                    >
                      {getMagnitudeLabel(earthquake.magnitude)}
                    </span>
                  </EarthquakeHeader>
                  <PlaceText>{earthquake.place}</PlaceText>
                  <TimeText>
                    📅 {formatDate(earthquake.time)}
                    <br />
                    📍 Profundidade: {formatDepth(earthquake.coordinates[2])}
                  </TimeText>
                </EarthquakeItem>
              ))}
            </EarthquakeList>
          )}
        </SidebarContent>
      </SidebarContainer>
    </>
  )
}
