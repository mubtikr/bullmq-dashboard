import { queue, QUEUE_NAME } from './queue.js';

const COUNT = Number(process.argv[2]) || 50;

async function addBulkJobs(count) {
  const jobs = Array.from({ length: count }, (_, i) => ({
    name: 'bulk-job',
    data: {
      index: i,
      message: `Bulk job #${i}`,
      timestamp: Date.now(),
    },
  }));

  const added = await queue.addBulk(jobs);
  console.log(`Added ${added.length} jobs to queue "${QUEUE_NAME}"`);

  await queue.close();
  process.exit(0);
}

addBulkJobs(COUNT).catch((err) => {
  console.error('Failed to add bulk jobs:', err);
  process.exit(1);
});
