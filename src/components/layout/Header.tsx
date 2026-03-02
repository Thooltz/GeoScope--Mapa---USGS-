import styled from 'styled-components'
import { Button } from '../ui/Button'

const HeaderContainer = styled.header`
  height: 64px;
  background: ${(props) => props.theme.colors.surface};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-shadow: ${(props) => props.theme.shadows.sm};
`

const LogoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
`

const LogoSubtitle = styled.span`
  font-size: 0.75rem;
  color: ${(props) => props.theme.colors.textSecondary};
  font-weight: 400;
  margin-left: 1.75rem;
`

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

interface HeaderProps {
  onToggleTheme: () => void
  theme: 'light' | 'dark'
}

export const Header = ({ onToggleTheme, theme }: HeaderProps) => {
  return (
    <HeaderContainer>
      <LogoContainer>
        <Logo>
          <span>🌍</span>
          GeoScope
        </Logo>
        <LogoSubtitle>Terremotos em tempo real ao redor do mundo</LogoSubtitle>
      </LogoContainer>
      <HeaderActions>
        <Button
          onClick={onToggleTheme}
          variant="outline"
          size="sm"
          aria-label={`Alternar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </Button>
      </HeaderActions>
    </HeaderContainer>
  )
}
