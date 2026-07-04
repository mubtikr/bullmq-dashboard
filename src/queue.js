import { Queue } from 'bullmq';
import { connection } from './connection.js';
import { QUEUE_NAME, QUEUE_NAMES } from './config.js';

export { QUEUE_NAME, QUEUE_NAMES } from './config.js';

export const queue = new Queue(QUEUE_NAME, { connection });
