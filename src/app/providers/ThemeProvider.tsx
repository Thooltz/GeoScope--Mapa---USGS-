import { ThemeProvider as StyledThemeProvider } from 'styled-components'
import { ReactNode } from 'react'
import { ThemeContextProvider, useThemeContext } from '../contexts/ThemeContext'
import { lightTheme, darkTheme } from '@/styles/theme'

const StyledThemeProviderWrapper = ({ children }: { children: ReactNode }) => {
  const { theme } = useThemeContext()

  return (
    <StyledThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
      {children}
    </StyledThemeProvider>
  )
}

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ThemeContextProvider>
      <StyledThemeProviderWrapper>{children}</StyledThemeProviderWrapper>
    </ThemeContextProvider>
  )
}
