import styled from 'styled-components'
import { useMap } from 'react-leaflet'
import { Button } from '@/components/ui/Button'

const ControlsContainer = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: ${(props) => props.theme.colors.surface};
  padding: 0.5rem;
  border-radius: 0.5rem;
  box-shadow: ${(props) => props.theme.shadows.lg};
  border: 1px solid ${(props) => props.theme.colors.border};
`

const ZoomButton = styled(Button)`
  width: 40px;
  height: 40px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: bold;
`

export const CustomZoomControls = () => {
  const map = useMap()

  const zoomIn = () => {
    map.zoomIn()
  }

  const zoomOut = () => {
    map.zoomOut()
  }

  const resetView = () => {
    map.setView([20, 0], 2, {
      animate: true,
      duration: 0.5,
    })
  }

  return (
    <ControlsContainer>
      <ZoomButton onClick={zoomIn} size="sm" title="Zoom in (+)" aria-label="Aumentar zoom">
        +
      </ZoomButton>
      <ZoomButton onClick={zoomOut} size="sm" title="Zoom out (-)" aria-label="Diminuir zoom">
        −
      </ZoomButton>
      <ZoomButton
        onClick={resetView}
        size="sm"
        variant="outline"
        title="Resetar visualização"
        aria-label="Resetar visualização do mapa"
      >
        🏠
      </ZoomButton>
    </ControlsContainer>
  )
}
