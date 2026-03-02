import styled from 'styled-components'
import { Card } from './Card'
import { Button } from './Button'

const ErrorContainer = styled(Card)`
  text-align: center;
  padding: 3rem 2rem;
`

const ErrorIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`

const ErrorTitle = styled.h3`
  color: ${(props) => props.theme.colors.error};
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
`

const ErrorMessage = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
`

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
}

export const ErrorState = ({
  title = 'Erro ao carregar dados',
  message = 'Não foi possível carregar os terremotos. Verifique sua conexão.',
  onRetry,
}: ErrorStateProps) => {
  return (
    <ErrorContainer>
      <ErrorIcon>⚠️</ErrorIcon>
      <ErrorTitle>{title}</ErrorTitle>
      <ErrorMessage>{message}</ErrorMessage>
      {onRetry && (
        <Button onClick={onRetry} variant="primary">
          Tentar novamente
        </Button>
      )}
    </ErrorContainer>
  )
}
