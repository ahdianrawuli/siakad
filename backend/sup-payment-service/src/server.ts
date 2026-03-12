import 'dotenv/config'
import app from "./app"

import { createServer } from 'http';

const PORT = process.env.PORT || 3000;

// Create the HTTP server using your app (Express)
const server = createServer(app);

// Start the server
server.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});

// Gracefully handle shutdown
process.on('SIGINT', () => {
    console.log('Gracefully shutting down...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});