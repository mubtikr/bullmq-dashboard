import express from 'express';
import { Queue } from 'bullmq';
import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter.js';
import { ExpressAdapter } from '@bull-board/express';
import { connection } from './src/connection.js';
import { BOARD_BASE_PATH, PORT, QUEUE_NAMES } from './src/config.js';

const queues = QUEUE_NAMES.map((queueName) => new Queue(queueName, { connection }));

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath(BOARD_BASE_PATH);

createBullBoard({
  queues: queues.map((queue) => new BullMQAdapter(queue)),
  serverAdapter,
});

const app = express();
app.use(BOARD_BASE_PATH, serverAdapter.getRouter());

app.listen(PORT, () => {
  console.log(`BullMQ dashboard running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT}${BOARD_BASE_PATH}`);
});
