// Starts an in-memory MongoDB on port 27017 for local testing of the Social Media Dashboard.
// Usage: node local-mongo.js
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const mongod = await MongoMemoryServer.create({
    instance: { port: 27017, dbName: 'SocialDB' },
  });
  console.log('Local MongoDB running at', mongod.getUri());

  const stop = async () => {
    await mongod.stop();
    process.exit(0);
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
})().catch((error) => {
  console.error('Failed to start local MongoDB:', error);
  process.exit(1);
});
