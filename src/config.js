import 'dotenv/config';

export const PORT = Number(process.env.PORT) || 3001;
export const QUEUE_NAME = process.env.QUEUE_NAME || 'example-queue';
export const BOARD_BASE_PATH = process.env.BOARD_BASE_PATH || '/admin/queues';

if (!process.env.REDIS_URL) {
  throw new Error('REDIS_URL is required. Copy .env.example to .env and set your Redis connection.');
}

export const REDIS_URL = process.env.REDIS_URL;
