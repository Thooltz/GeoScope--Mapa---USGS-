import styled from 'styled-components'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = styled.button<ButtonProps>`
  padding: ${(props) => {
    if (props.size === 'sm') return '0.5rem 1rem'
    if (props.size === 'lg') return '0.875rem 1.75rem'
    return '0.75rem 1.5rem'
  }};
  font-size: ${(props) => {
    if (props.size === 'sm') return '0.875rem'
    if (props.size === 'lg') return '1.125rem'
    return '1rem'
  }};
  font-weight: 500;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
  background: ${(props) => {
    if (props.variant === 'secondary')
      return props.theme.colors.secondary
    if (props.variant === 'outline') return 'transparent'
    return props.theme.colors.primary
  }};
  color: ${(props) => {
    if (props.variant === 'outline')
      return props.theme.colors.text
    return '#ffffff'
  }};
  border: ${(props) =>
    props.variant === 'outline'
      ? `1px solid ${props.theme.colors.border}`
      : 'none'};

  &:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
    box-shadow: ${(props) => props.theme.shadows.md};
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`
