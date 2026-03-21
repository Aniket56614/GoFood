import app from './app.js';
const DEFAULT_PORT = Number(process.env.PORT) || 5000;
const MAX_PORT_SHIFT = 5;

const startServer = (port = DEFAULT_PORT, attemptsLeft = MAX_PORT_SHIFT) => {
  const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && attemptsLeft > 0) {
      const nextPort = port + 1;
      console.warn(`Port ${port} in use, trying ${nextPort}...`);
      startServer(nextPort, attemptsLeft - 1);
    } else {
      console.error(`Failed to start server: ${error.message}`);
      process.exit(1);
    }
  });
};

startServer();
