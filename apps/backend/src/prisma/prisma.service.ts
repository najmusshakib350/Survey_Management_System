import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client';
import 'dotenv/config';
import { winstonLogger } from '../logger/winston.logger';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const connectionString = process.env.DATABASE_URL || '';
    const adapter = new PrismaPg({ connectionString });
    super({ adapter });
  }

  async onModuleInit() {
    try {
      await this.$connect();
      const result = await this.$queryRaw`SELECT 1+1 AS result;`;
      winstonLogger.info(
        `Database connection is OK: ${JSON.stringify(result)}`,
      );
    } catch (error) {
      winstonLogger.error('Database connection failed', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
      winstonLogger.info('Database disconnected successfully');
    } catch (error) {
      winstonLogger.error('Error during database disconnect', error);
    }
  }
}
