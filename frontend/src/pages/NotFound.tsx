import { NavigationButton } from '@/components/layout/NavigationButton'

export function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <NavigationButton to="/">Home</NavigationButton>
    </main>
  )
}
