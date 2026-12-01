import { Injectable, NotFoundException, PipeTransform } from '@nestjs/common';

const OBJECT_ID = /^[a-f0-9]{24}$/i;

/** A malformed id can never match a document, so it is reported as "not found" rather than "bad request". */
@Injectable()
export class ParseObjectIdPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (!OBJECT_ID.test(value)) throw new NotFoundException('Resource not found');
    return value;
  }
}
