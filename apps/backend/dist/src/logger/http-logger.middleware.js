"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpLoggerMiddleware = void 0;
const common_1 = require("@nestjs/common");
const winston_logger_1 = require("./winston.logger");
let HttpLoggerMiddleware = class HttpLoggerMiddleware {
    use(req, res, next) {
        const { method, originalUrl } = req;
        const startTime = Date.now();
        res.on('finish', () => {
            const duration = Date.now() - startTime;
            const statusCode = res.statusCode;
            winston_logger_1.winstonLogger.info(`${method} ${originalUrl} ${statusCode} - ${duration}ms`);
            if (duration > 1000) {
                winston_logger_1.winstonLogger.warn(`SLOW API: ${method} ${originalUrl} took ${duration}ms`);
            }
            if (statusCode >= 500) {
                winston_logger_1.winstonLogger.error(`SERVER ERROR: ${method} ${originalUrl} returned ${statusCode}`);
            }
        });
        next();
    }
};
exports.HttpLoggerMiddleware = HttpLoggerMiddleware;
exports.HttpLoggerMiddleware = HttpLoggerMiddleware = __decorate([
    (0, common_1.Injectable)()
], HttpLoggerMiddleware);
//# sourceMappingURL=http-logger.middleware.js.map