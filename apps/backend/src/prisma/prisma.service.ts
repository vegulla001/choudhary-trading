import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private static pool: pg.Pool;

  constructor() {
    // Hardcode parameters into explicit driver object keys to bypass URL parser errors [source: 3]
    const pool = new pg.Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'ct_nextjs_db',
      password: 'Vegulla@001',
      port: 5432,
    });

    const adapter = new PrismaPg(pool);
    super({ adapter });
    
    PrismaService.pool = pool;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
    await PrismaService.pool.end();
  }
}