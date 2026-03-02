import { ReactNode } from 'react'
import styled from 'styled-components'
import { Card } from './Card'

const InfoCardContainer = styled(Card)`
  background: ${(props) => props.theme.colors.info}15;
  border-left: 4px solid ${(props) => props.theme.colors.info};
`

const InfoTitle = styled.h4`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const InfoText = styled.p`
  font-size: 0.8125rem;
  color: ${(props) => props.theme.colors.textSecondary};
  margin: 0;
  line-height: 1.5;
`

interface InfoCardProps {
  title: string
  children: ReactNode
  icon?: string
}

export const InfoCard = ({ title, children, icon = 'ℹ️' }: InfoCardProps) => {
  return (
    <InfoCardContainer>
      <InfoTitle>
        <span>{icon}</span>
        {title}
      </InfoTitle>
      <InfoText>{children}</InfoText>
    </InfoCardContainer>
  )
}
