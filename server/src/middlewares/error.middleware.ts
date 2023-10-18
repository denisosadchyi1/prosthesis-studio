import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { MongoError } from 'mongodb';

@Catch(MongoError)
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: MongoError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    const status = 500; // You can customize the HTTP status code
    const message = 'Duplicate key error. The resource already exists.';
    response.status(status).json({ message });
  }
}
