import * as winston from 'winston';
import * as path from 'path';

export const winstonLogger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.printf(({ level, message, timestamp, stack }) => {
      return stack
        ? `${timestamp} [${level.toUpperCase()}] ${message}\n${stack}`
        : `${timestamp} [${level.toUpperCase()}] ${message}`;
    }),
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
    }),
    new winston.transports.File({
      filename: path.join('logs', 'app.log'),
      level: 'info',
      handleExceptions: true,
    }),

    // Only warnings and errors
    new winston.transports.File({
      filename: path.join('logs', 'error.log'),
      level: 'warn',
      handleExceptions: true,
    }),
  ],
  exitOnError: false,
});
