import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { winstonLogger } from './winston.logger';

@Injectable()
export class HttpLoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl } = req;
    const startTime = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const statusCode = res.statusCode;

      winstonLogger.info(
        `${method} ${originalUrl} ${statusCode} - ${duration}ms`,
      );

      // Slow API warning
      if (duration > 1000) {
        winstonLogger.warn(
          `SLOW API: ${method} ${originalUrl} took ${duration}ms`,
        );
      }

      if (statusCode >= 500) {
        winstonLogger.error(
          `SERVER ERROR: ${method} ${originalUrl} returned ${statusCode}`,
        );
      }
    });

    next();
  }
}
