import { BadRequestException, PipeTransform } from '@nestjs/common';
import type { ApiErrorBody, ApiIssue } from '@prosthesis/shared';
import type { z } from 'zod';

export function toIssues(error: z.ZodError): ApiIssue[] {
  return error.issues.map((issue) => ({
    path: issue.path.map(String).join('.'),
    message: issue.message,
  }));
}

export function validationFailed(issues: ApiIssue[]): BadRequestException {
  const body: ApiErrorBody = { statusCode: 400, message: 'Validation failed', issues };
  return new BadRequestException(body);
}

/** Validates and transforms a request part with a schema from the shared contract. */
export class ZodValidationPipe<TSchema extends z.ZodType> implements PipeTransform {
  constructor(private readonly schema: TSchema) {}

  transform(value: unknown): z.output<TSchema> {
    const result = this.schema.safeParse(value);
    if (!result.success) throw validationFailed(toIssues(result.error));
    return result.data;
  }
}
