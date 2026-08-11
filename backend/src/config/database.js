const mongoose = require('mongoose');

async function connectDatabase() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('MONGO_URI is not set. Check your .env file against .env.example.');
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(uri);
    console.log('[database] MongoDB Atlas connected');
  } catch (err) {
    console.error('[database] Connection failed:', err.message);
    // Fail fast — the app should not run in an undefined state.
    process.exit(1);
  }

  mongoose.connection.on('disconnected', () => {
    console.warn('[database] MongoDB disconnected');
  });
}

module.exports = { connectDatabase };
