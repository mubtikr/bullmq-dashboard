import { Queue } from 'bullmq';
import { connection } from './connection.js';
import { QUEUE_NAME } from './config.js';

export { QUEUE_NAME } from './config.js';

export const queue = new Queue(QUEUE_NAME, { connection });
