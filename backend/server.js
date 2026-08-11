require('dotenv').config();

const { createApp } = require('./src/app');
const { connectDatabase } = require('./src/config/database');
const { initFirebaseAdmin } = require('./src/config/firebase');

async function start() {
  initFirebaseAdmin();
  await connectDatabase();

  const app = createApp();
  const port = process.env.PORT || 5000;

  app.listen(port, () => {
    console.log(`[server] Derma AI backend listening on port ${port}`);
  });
}

start().catch((err) => {
  console.error('[server] Failed to start:', err);
  process.exit(1);
});
