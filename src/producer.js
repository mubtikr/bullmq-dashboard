import { queue, QUEUE_NAME } from './queue.js';

const jobData = {
  message: 'Hello from a sample job',
  createdAt: new Date().toISOString(),
};

async function addSampleJob() {
  const job = await queue.add('sample-job', jobData);
  console.log(`Added job ${job.id} to queue "${QUEUE_NAME}"`);

  await queue.close();
  process.exit(0);
}

addSampleJob().catch((err) => {
  console.error('Failed to add job:', err);
  process.exit(1);
});
