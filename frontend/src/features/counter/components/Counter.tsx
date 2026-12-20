import Plus from 'lucide-react/icons/plus'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useCounter } from '@/features/counter/hooks'

export function Counter() {
  const { count, status, incrementMutation, resetMutation, isPending } =
    useCounter()

  return (
    <Card className="w-full max-w-sm" aria-labelledby="counter-title">
      <CardHeader>
        <CardTitle id="counter-title">Tap counter</CardTitle>
        <CardDescription>Live shared counter</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <CardTitle className="text-center">
          <output aria-live="polite" aria-atomic="true">
            {count}
          </output>
        </CardTitle>
        <div className="flex gap-2">
          <Button
            type="button"
            size="lg"
            disabled={isPending}
            onClick={() => incrementMutation.mutate()}
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            {incrementMutation.isPending ? 'Saving...' : 'Tap for more'}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            disabled={isPending}
            onClick={() => resetMutation.mutate()}
          >
            {resetMutation.isPending ? 'Resetting...' : 'Reset'}
          </Button>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Badge variant="secondary">Live stream: {status}</Badge>
        {incrementMutation.isError || resetMutation.isError ? (
          <Alert variant="destructive">
            <AlertTitle>Update failed</AlertTitle>
            <AlertDescription>Please try again.</AlertDescription>
          </Alert>
        ) : null}
      </CardFooter>
    </Card>
  )
}
