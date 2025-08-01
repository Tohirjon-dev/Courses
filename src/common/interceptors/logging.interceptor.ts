import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();

    const { method, url, ip, body, query } = req;

    const userAgent = req.get('user-agent') || '';
    const now = Date.now();

    this.logger.log(`[Request] ${method} ${url} - IP:${ip}`);
    this.logger.debug(`User-Agent:${userAgent}`);
    this.logger.debug(`Query:${JSON.stringify(query)}`);
    this.logger.debug(`Body:${JSON.stringify(body)}`);

    return next.handle().pipe(
      tap((data) => {
        const responseTime = Date.now() - now;
        const statusCode = res.statusCode;

        this.logger.log(
          `[Response] ${method} ${url} - ${statusCode} - ${responseTime} ms`,
        );
        this.logger.debug(`ResponseData : ${JSON.stringify(data)}`);
      }),
    );
  }
}
