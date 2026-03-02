import styled from 'styled-components'

export const Card = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: ${(props) => props.theme.shadows.sm};
`
