import { ApiBody, type SchemaObject } from '@nestjs/swagger';
import { z } from 'zod';

/** Documents a request body straight from the shared zod schema, so docs cannot drift from validation. */
export function ApiZodBody(schema: z.ZodType, description?: string): MethodDecorator {
  const jsonSchema = z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' });
  const { $schema: _dialect, ...openApiSchema } = jsonSchema;
  return ApiBody({ schema: openApiSchema as SchemaObject, description });
}
