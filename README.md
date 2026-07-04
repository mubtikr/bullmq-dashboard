# BullMQ Dashboard

A minimal [BullMQ](https://docs.bullmq.io/) dashboard using [Bull Board](https://github.com/felixmosh/bull-board). Use it to inspect queues, view jobs, and retry or clean up failed work.

## Prerequisites

- Node.js 16+
- Redis

## Setup

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the example environment file and update it for your setup:

   ```bash
   cp .env.example .env
   ```

4. Start the dashboard:

   ```bash
   npm start
   ```

5. Open the UI at `http://localhost:3001/admin/queues` (or the port/path configured in `.env`).

## Environment variables

| Variable | Description | Default |
| --- | --- | --- |
| `REDIS_URL` | Redis connection URL | required |
| `PORT` | HTTP port for the dashboard | `3001` |
| `QUEUE_NAME` | BullMQ queue name(s) to monitor, separated by commas | `example-queue` |
| `BOARD_BASE_PATH` | URL path for the Bull Board UI | `/admin/queues` |

Example `.env`:

```env
REDIS_URL=redis://127.0.0.1:6379/0
PORT=3001
QUEUE_NAME=example-queue,another-queue
BOARD_BASE_PATH=/admin/queues
```

If your Redis password contains special characters, wrap `REDIS_URL` in quotes.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the dashboard server |
| `npm run dev` | Start with nodemon for local development |
| `npm run add-job` | Add a single sample job to the configured queue |
| `npm run add-jobs:bulk` | Add bulk sample jobs (default: 50) |

Add a custom number of bulk jobs:

```bash
node src/producer-bulk.js 100
```

## Project structure

```text
.
├── index.js              # Express server + Bull Board UI
├── src/
│   ├── config.js         # Environment configuration
│   ├── connection.js     # Redis connection
│   ├── queue.js          # BullMQ queue instance
│   ├── producer.js       # Add a single sample job
│   └── producer-bulk.js  # Add multiple sample jobs
├── .env.example          # Example environment variables
└── package.json
```

## Security note

This dashboard does not include authentication. Do not expose it publicly without adding your own access controls.

## License

MIT
