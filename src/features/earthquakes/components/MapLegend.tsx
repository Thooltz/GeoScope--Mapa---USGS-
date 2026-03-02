import styled from 'styled-components'
import { Card } from '@/components/ui/Card'
import { useTheme } from 'styled-components'
import { getMagnitudeColor } from '@/lib/utils'

const LegendContainer = styled(Card)`
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  z-index: 1000;
  padding: 1rem;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: ${(props) => props.theme.shadows.lg};
  min-width: 200px;
`

const LegendTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  margin: 0 0 0.75rem 0;
`

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  color: ${(props) => props.theme.colors.textSecondary};
`

const LegendDot = styled.div<{ $color: string }>`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: ${(props) => props.$color};
  border: 2px solid white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
`

const LegendText = styled.span`
  flex: 1;
`

export const MapLegend = () => {
  const theme = useTheme()

  const legendItems = [
    {
      color: getMagnitudeColor(1, theme),
      label: 'Baixo (< 2.5)',
      description: 'Terremotos menores',
    },
    {
      color: getMagnitudeColor(3.5, theme),
      label: 'Médio (2.5 - 5.0)',
      description: 'Terremotos moderados',
    },
    {
      color: getMagnitudeColor(6, theme),
      label: 'Alto (≥ 5.0)',
      description: 'Terremotos fortes',
    },
  ]

  return (
    <LegendContainer>
      <LegendTitle>Legenda de Magnitude</LegendTitle>
      {legendItems.map((item, index) => (
        <LegendItem key={index}>
          <LegendDot $color={item.color} />
          <LegendText>
            <strong>{item.label}</strong>
            <br />
            <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>
              {item.description}
            </span>
          </LegendText>
        </LegendItem>
      ))}
      <div
        style={{
          marginTop: '0.75rem',
          paddingTop: '0.75rem',
          borderTop: `1px solid ${theme.colors.border}`,
          fontSize: '0.7rem',
          color: theme.colors.textSecondary,
          lineHeight: '1.4',
        }}
      >
        <div style={{ marginBottom: '0.25rem' }}>💡 Clique nos pontos para ver detalhes</div>
        <div>🔍 Use a roda do mouse ou os botões +/− para dar zoom</div>
        <div>🖱️ Arraste o mapa para navegar</div>
      </div>
    </LegendContainer>
  )
}
