import express from 'express';
import authRoutes from './routes/auth.route';
import menuRoutes from './routes/menu.route';
import roleRoutes from './routes/role.route';
import userRoutes from './routes/user.route';
import internalRoutes from './routes/internal.route';
import fcmTokenRoutes from './routes/fcm-token.route'
import successHandler from './middlewares/success.middleware';
import errorHandler from './middlewares/error.middleware';
import cors from "cors";

const app = express();

app.use(
    cors({
        origin: ["http://localhost:3001", "http://192.168.1.20:3001", "http://192.168.1.19:3001"],
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: false, // kalau perlu cookie / session
    })
);

app.use(express.json());
app.use(successHandler);
app.use('/auth', authRoutes);
app.use('/menu', menuRoutes);
app.use('/role', roleRoutes);
app.use('/user', userRoutes);
app.use('/internal', internalRoutes);
app.use('/fcm-token', fcmTokenRoutes);

// Error handler
app.use(errorHandler);

export default app;