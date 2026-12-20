import type { GenerateSpecOptions } from 'hono-openapi'

export const openApiOptions = {
  documentation: {
    info: {
      title: 'Fullstack Template API',
      description: 'Validated API routes with generated OpenAPI documentation.',
      version: '0.2.0',
    },
  },
  defaultValidationErrorResponse: false,
  exclude: ['/api/openapi.json', '/api/docs'],
} satisfies Partial<GenerateSpecOptions>
