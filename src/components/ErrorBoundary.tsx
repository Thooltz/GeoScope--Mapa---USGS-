import { Component, ErrorInfo, ReactNode } from 'react'
import styled from 'styled-components'
import { Button } from './ui/Button'

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 2rem;
  background: #f8fafc;
  text-align: center;
`

const ErrorTitle = styled.h1`
  font-size: 2rem;
  color: #ef4444;
  margin-bottom: 1rem;
`

const ErrorMessage = styled.pre`
  background: white;
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  max-width: 800px;
  overflow: auto;
  text-align: left;
  font-size: 0.875rem;
  color: #1e293b;
  margin-bottom: 1.5rem;
`

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Erro capturado pelo ErrorBoundary:', error, errorInfo)
    this.setState({
      error,
      errorInfo,
    })
  }

  public render() {
    if (this.state.hasError) {
      return (
        <ErrorContainer>
          <ErrorTitle>⚠️ Algo deu errado!</ErrorTitle>
          <ErrorMessage>
            <strong>Erro:</strong> {this.state.error?.toString()}
            <br />
            <br />
            <strong>Stack:</strong>
            <br />
            {this.state.error?.stack}
            {this.state.errorInfo && (
              <>
                <br />
                <br />
                <strong>Component Stack:</strong>
                <br />
                {this.state.errorInfo.componentStack}
              </>
            )}
          </ErrorMessage>
          <Button
            onClick={() => {
              if (typeof window !== 'undefined') {
                this.setState({ hasError: false, error: null, errorInfo: null })
                window.location.reload()
              }
            }}
          >
            Recarregar página
          </Button>
        </ErrorContainer>
      )
    }

    return this.props.children
  }
}
