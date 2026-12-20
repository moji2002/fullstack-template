import type { Context } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { streamSSE } from 'hono/streaming'
import type { CounterHub } from '../services/counter.js'
import { logger } from '../infrastructure/logger.js'
import { validationHook } from '../middleware/validation.js'
import { emptyQuery } from '../contracts/schemas.js'
import { validationErrorResponse } from '../docs/responses.js'

export const eventsDocs = describeRoute({
  summary: 'Stream live counter events',
  responses: {
    200: {
      description: 'Server-sent counter events',
      content: {
        'text/event-stream': { schema: { type: 'string' } },
      },
    },
    400: validationErrorResponse(),
  },
})

export const eventsQueryValidator = validator(
  'query',
  emptyQuery,
  validationHook,
)

export const createEventsHandler =
  (counter: CounterHub) => async (c: Context) => {
    return streamSSE(
      c,
      async (stream) => {
        const send = async (count: number) => {
          if (stream.aborted) return
          await stream.writeSSE({
            event: 'counter',
            data: JSON.stringify({ count }),
          })
        }
        const aborted = new Promise<void>((resolve) => {
          stream.onAbort(resolve)
        })
        const unsubscribe = counter.subscribe((count) => {
          void send(count).catch((error) => {
            if (!stream.aborted) {
              logger.error(
                { err: error, path: c.req.path },
                'SSE counter update failed',
              )
            }
          })
        })

        try {
          await send(counter.count)
          if (!stream.aborted) await aborted
        } finally {
          unsubscribe()
        }
      },
      (error, stream) => {
        if (!stream.aborted) {
          logger.error({ err: error, path: c.req.path }, 'SSE stream failed')
        }
      },
    )
  }
