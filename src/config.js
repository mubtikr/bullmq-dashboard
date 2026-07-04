import 'dotenv/config';

export const PORT = Number(process.env.PORT) || 3001;
const DEFAULT_QUEUE_NAME = 'example-queue';
const rawQueueNames = process.env.QUEUE_NAME || DEFAULT_QUEUE_NAME;

export const QUEUE_NAMES = rawQueueNames
  .split(',')
  .map((queueName) => queueName.trim())
  .filter(Boolean);

if (QUEUE_NAMES.length === 0) {
  QUEUE_NAMES.push(DEFAULT_QUEUE_NAME);
}

export const QUEUE_NAME = QUEUE_NAMES[0] || DEFAULT_QUEUE_NAME;
export const BOARD_BASE_PATH = process.env.BOARD_BASE_PATH || '/admin/queues';

if (!process.env.REDIS_URL) {
  throw new Error('REDIS_URL is required. Copy .env.example to .env and set your Redis connection.');
}

export const REDIS_URL = process.env.REDIS_URL;
