import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { EarthquakeMap } from '@/features/earthquakes/components/EarthquakeMap'
import { StatsDashboard } from '@/features/earthquakes/components/StatsDashboard'
import { useEarthquakes } from '@/features/earthquakes/hooks/useEarthquakes'
import { useThemeContext } from '@/app/contexts/ThemeContext'
import { Period, Earthquake } from '@/lib/types'

const Layout = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
`

const MainContent = styled.main`
  flex: 1;
  margin-left: 400px;
  margin-top: 64px;
  height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  overflow: visible;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`

const MapSection = styled.section`
  flex: 1;
  position: relative;
  overflow: visible;
  z-index: 1;
`

const StatsSection = styled.section`
  padding: 1.5rem;
  background: ${(props) => props.theme.colors.background};
  border-top: 1px solid ${(props) => props.theme.colors.border};
  max-height: 400px;
  overflow-y: auto;
`

export const Home = () => {
  const { theme, toggleTheme } = useThemeContext()
  const [period, setPeriod] = useState<Period>('24hours')
  const [activeEarthquake, setActiveEarthquake] = useState<Earthquake | null>(
    null
  )
  const [filteredEarthquakes, setFilteredEarthquakes] = useState<Earthquake[]>(
    []
  )

  const { data: earthquakes, isLoading, error, refetch } = useEarthquakes(period)

  useEffect(() => {
    if (earthquakes) {
      setFilteredEarthquakes(earthquakes)
    }
  }, [earthquakes])

  const handleEarthquakeClick = (earthquake: Earthquake) => {
    setActiveEarthquake(earthquake)
  }

  return (
    <Layout>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Sidebar
        earthquakes={earthquakes}
        isLoading={isLoading}
        error={error}
        onRetry={() => refetch()}
        period={period}
        onPeriodChange={setPeriod}
        onEarthquakeClick={handleEarthquakeClick}
        activeEarthquakeId={activeEarthquake?.id || null}
        onFilteredChange={setFilteredEarthquakes}
      />
      <MainContent>
        <MapSection>
          {isLoading && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                background: '#f8fafc',
                gap: '1rem',
              }}
            >
              <div style={{ fontSize: '3rem' }}>🌍</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 500, color: '#64748b' }}>
                Carregando dados dos terremotos...
              </div>
              <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
                Aguarde enquanto buscamos as informações mais recentes
              </div>
            </div>
          )}
          {error && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                background: '#f8fafc',
                gap: '1rem',
                padding: '2rem',
              }}
            >
              <div style={{ fontSize: '3rem' }}>⚠️</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 500, color: '#ef4444' }}>
                Erro ao carregar dados
              </div>
              <div style={{ fontSize: '0.875rem', color: '#64748b', textAlign: 'center' }}>
                Não foi possível conectar à API da USGS. Verifique sua conexão com a internet.
              </div>
            </div>
          )}
          {!isLoading && !error && (
            <EarthquakeMap
              earthquakes={filteredEarthquakes}
              activeEarthquake={activeEarthquake}
              onMarkerClick={handleEarthquakeClick}
            />
          )}
        </MapSection>
        <StatsSection>
          <StatsDashboard earthquakes={filteredEarthquakes} />
        </StatsSection>
      </MainContent>
    </Layout>
  )
}
