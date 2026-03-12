import dotenv from "dotenv";
import app from "./app"

import { createServer } from 'http';

const envPath: any = {
    "local": ".env.local",
    "staging": ".env.staging",
    "production": ".env.production",
}

dotenv.config({ path: envPath[process.env.NODE_ENV as string] });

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