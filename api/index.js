// Vercel entrypoint. The Express app is created once per function instance.
// Local development still uses src/server/app.ts via `npm start`.
const { createApp } = require('../dist/server/server.js');

const app = createApp();

module.exports = app;
