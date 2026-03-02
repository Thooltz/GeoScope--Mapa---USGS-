import styled from 'styled-components'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card } from '@/components/ui/Card'
import { Earthquake } from '@/lib/types'
import { calculateStats, getMagnitudeDistribution } from '@/lib/utils'

const DashboardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`

const StatCard = styled(Card)`
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(props) => props.theme.shadows.md};
  }
`

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
`

const StatIcon = styled.span`
  font-size: 1.5rem;
`

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.textSecondary};
  font-weight: 500;
`

const ChartContainer = styled(Card)`
  margin-top: 1.5rem;
`

const ChartTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const ChartSubtitle = styled.p`
  font-size: 0.8125rem;
  color: ${(props) => props.theme.colors.textSecondary};
  margin: 0 0 1rem 0;
`

interface StatsDashboardProps {
  earthquakes: Earthquake[]
}

export const StatsDashboard = ({ earthquakes }: StatsDashboardProps) => {
  const stats = calculateStats(earthquakes)
  const distribution = getMagnitudeDistribution(earthquakes)

  return (
    <>
      <DashboardContainer>
        <StatCard>
          <StatValue>
            <StatIcon>🌍</StatIcon>
            {stats.total}
          </StatValue>
          <StatLabel>Total de terremotos registrados</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>
            <StatIcon>⚠️</StatIcon>
            {stats.maxMagnitude.toFixed(1)}
          </StatValue>
          <StatLabel>Maior magnitude (Máx)</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>
            <StatIcon>📊</StatIcon>
            {stats.avgMagnitude.toFixed(2)}
          </StatValue>
          <StatLabel>Média de magnitude</StatLabel>
        </StatCard>
      </DashboardContainer>

      {earthquakes.length > 0 && (
        <ChartContainer>
          <ChartTitle>📈 Distribuição por Magnitude</ChartTitle>
          <ChartSubtitle>
            Quantidade de terremotos em cada faixa de magnitude
          </ChartSubtitle>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={distribution}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis 
                dataKey="range" 
                tick={{ fontSize: 12 }}
                label={{ value: 'Faixa de Magnitude', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                label={{ value: 'Quantidade', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem',
                }}
              />
              <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      )}
    </>
  )
}
