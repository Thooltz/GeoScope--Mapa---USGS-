import styled, { keyframes } from 'styled-components'

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

const SkeletonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const SkeletonItem = styled.div`
  height: 60px;
  background: ${(props) => props.theme.colors.border};
  border-radius: 0.5rem;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`

export const Loading = () => {
  return (
    <SkeletonContainer>
      {Array.from({ length: 5 }).map((_, i) => (
        <SkeletonItem key={i} />
      ))}
    </SkeletonContainer>
  )
}

export const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid ${(props) => props.theme.colors.border};
  border-top-color: ${(props) => props.theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
  margin: 2rem auto;
`
