const Redis = require('ioredis');

const host = process.env.REDIS_HOST || 'localhost';
const port = Number(process.env.REDIS_PORT || 6379);
const queue = process.env.REDIS_QUEUE || 'submissions';

const redis = new Redis({ host, port });

console.log(`[worker] listening on queue "${queue}" at ${host}:${port}...`);

async function loop() {
  while (true) {
    try {
      const res = await redis.blpop(queue, 0); // block pop
      const payload = JSON.parse(res[1]);
      console.log('[worker] received job:', payload);
      // TODO: here you would dispatch to language-specific runner
      // This is only a stub to prove API -> Queue -> Worker flow.
    } catch (e) {
      console.error('[worker] error:', e);
    }
  }
}

loop();
