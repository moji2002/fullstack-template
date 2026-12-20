import { type ReactNode } from 'react'
import { useLocation } from 'wouter'
import { Button } from '@/components/ui/button'

export function NavigationButton({
  to,
  children,
}: {
  to: string
  children: ReactNode
}) {
  const [, navigate] = useLocation()
  return <Button onClick={() => navigate(to)}>{children}</Button>
}
