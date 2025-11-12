import { ReactNode } from 'react'
import { useSystemConfig } from '../hooks/useSystemConfig'
import { RegistrationDisabled } from '../components/RegistrationDisabled'

interface RegisterGuardProps {
  children: ReactNode
}

export default function RegisterGuard({ children }: RegisterGuardProps) {
  const { config: systemConfig } = useSystemConfig()
  const registrationEnabled = systemConfig?.registration_enabled !== false

  if (!registrationEnabled) {
    return <RegistrationDisabled />
  }

  return <>{children}</>
}
