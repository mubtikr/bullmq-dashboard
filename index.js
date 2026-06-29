import express from 'express';
import { Queue } from 'bullmq';
import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { ExpressAdapter } from '@bull-board/express';
import { connection } from './src/connection.js';
import { BOARD_BASE_PATH, PORT, QUEUE_NAME } from './src/config.js';

const exampleQueue = new Queue(QUEUE_NAME, { connection });

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath(BOARD_BASE_PATH);

createBullBoard({
  queues: [new BullMQAdapter(exampleQueue)],
  serverAdapter,
});

const app = express();
app.use(BOARD_BASE_PATH, serverAdapter.getRouter());

app.listen(PORT, () => {
  console.log(`BullMQ dashboard running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT}${BOARD_BASE_PATH}`);
});
