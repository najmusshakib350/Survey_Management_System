"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaService = void 0;
const common_1 = require("@nestjs/common");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("../../generated/prisma/client");
require("dotenv/config");
const winston_logger_1 = require("../logger/winston.logger");
let PrismaService = class PrismaService extends client_1.PrismaClient {
    constructor() {
        const connectionString = process.env.DATABASE_URL || '';
        const adapter = new adapter_pg_1.PrismaPg({ connectionString });
        super({ adapter });
    }
    async onModuleInit() {
        try {
            await this.$connect();
            const result = await this.$queryRaw `SELECT 1+1 AS result;`;
            winston_logger_1.winstonLogger.info(`Database connection is OK: ${JSON.stringify(result)}`);
        }
        catch (error) {
            winston_logger_1.winstonLogger.error('Database connection failed', error);
            throw error;
        }
    }
    async onModuleDestroy() {
        try {
            await this.$disconnect();
            winston_logger_1.winstonLogger.info('Database disconnected successfully');
        }
        catch (error) {
            winston_logger_1.winstonLogger.error('Error during database disconnect', error);
        }
    }
};
exports.PrismaService = PrismaService;
exports.PrismaService = PrismaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], PrismaService);
//# sourceMappingURL=prisma.service.js.map