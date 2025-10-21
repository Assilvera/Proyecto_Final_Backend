import Redis from 'ioredis';
import { IJobQueue } from '../../application/ports/job-queue.port';

export class RedisQueueAdapter implements IJobQueue {
  private client: Redis;
  constructor(host = process.env.REDIS_HOST || 'localhost', port = Number(process.env.REDIS_PORT || 6379)) {
    this.client = new Redis({ host, port });
  }
  async publish(queue: string, message: any): Promise<void> {
    await this.client.rpush(queue, JSON.stringify(message));
  }
}
