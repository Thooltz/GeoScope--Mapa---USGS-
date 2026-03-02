import styled from 'styled-components'
import { Card } from './Card'

const EmptyContainer = styled(Card)`
  text-align: center;
  padding: 3rem 2rem;
`

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`

const EmptyTitle = styled.h3`
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
`

const EmptyMessage = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  font-size: 0.875rem;
  line-height: 1.5;
`

interface EmptyStateProps {
  title?: string
  message?: string
}

export const EmptyState = ({
  title = 'Nenhum resultado encontrado',
  message = 'Tente ajustar os filtros acima para ver mais terremotos. Você pode alterar o período, a magnitude mínima ou buscar por localização específica.',
}: EmptyStateProps) => {
  return (
    <EmptyContainer>
      <EmptyIcon>🔍</EmptyIcon>
      <EmptyTitle>{title}</EmptyTitle>
      <EmptyMessage>{message}</EmptyMessage>
    </EmptyContainer>
  )
}
