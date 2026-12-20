import { Counter } from '@/features/counter/components/Counter'
import { useHealth } from '@/features/health/hooks'
import { NavigationButton } from '@/components/layout/NavigationButton'

export function Home() {
  const healthQuery = useHealth()

  const apiStatus = healthQuery.isPending
    ? 'Checking API...'
    : healthQuery.isError
      ? 'API unavailable'
      : 'API connected'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Fullstack Template</h1>
      <p className="text-muted-foreground">{apiStatus}</p>
      <Counter />
      <NavigationButton to="/about">About</NavigationButton>
    </main>
  )
}
