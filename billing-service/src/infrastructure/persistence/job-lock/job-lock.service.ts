import { Injectable, Logger } from "@nestjs/common";
import { randomUUID } from "crypto";
import { hostname } from "os";
import { PrismaService } from "../../prisma/prisma.service";


@Injectable()
export class JobLockService {
  private readonly logger = new Logger(JobLockService.name);
  private readonly instanceId = `${hostname()}-${process.pid}-${randomUUID().slice(0, 8)}`;

  constructor(private readonly prisma: PrismaService) {}


  async runExclusive(name: string, ttlMs: number, fn: () => Promise<void>): Promise<void> {
    const acquired = await this.tryAcquire(name, ttlMs);
    if (!acquired) {
      this.logger.debug(`Job "${name}" po ekzekutohet nga nje instance tjeter, anashkalohet.`);
      return;
    }

    try {
      await fn();
    } finally {
      await this.release(name).catch((err) =>
        this.logger.warn(`Lirimi i lock-ut "${name}" deshtoi (do skadoje vete): ${err instanceof Error ? err.message : err}`),
      );
    }
  }

  private async tryAcquire(name: string, ttlMs: number): Promise<boolean> {
    const now = new Date();
    const until = new Date(now.getTime() + ttlMs);

    // 1 query atomike: krijon lock-un, ose e merr nese ai ekzistues ka skaduar.
    // Nese eshte ende i zene, WHERE nuk plotesohet dhe s'kthehet asnje rresht.
    const rows = await this.prisma.$queryRaw<{ name: string }[]>`
      INSERT INTO job_locks (name, locked_until, locked_by)
      VALUES (${name}, ${until}, ${this.instanceId})
      ON CONFLICT (name) DO UPDATE
        SET locked_until = EXCLUDED.locked_until,
            locked_by = EXCLUDED.locked_by
        WHERE job_locks.locked_until < ${now}
      RETURNING name
    `;
    return rows.length > 0;
  }

  private async release(name: string): Promise<void> {
    // Liro vetem nese e mban ende kjo instance (mund te kete skaduar dhe marre nje tjeter).
    await this.prisma.$executeRaw`
      UPDATE job_locks SET locked_until = ${new Date()}
      WHERE name = ${name} AND locked_by = ${this.instanceId}
    `;
  }
}