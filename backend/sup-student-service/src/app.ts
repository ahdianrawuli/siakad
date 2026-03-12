import express from 'express';
import studentRoutes from './routes/student.route';
import parentRoutes from './routes/parent.route';
import studentViolationRoutes from './routes/student-violation.route';
import studentAchievementRoutes from './routes/student-achievement.route';
import studentConselingRoutes from './routes/student-conseling.route';
import internalRoutes from './routes/internal.route';
import registrationRoutes from './routes/registration.route';
import studentDocumentRoutes from "./routes/student-document.route"
import exportRoutes from './routes/export.route';
import reportRoutes from './routes/report.route';
import importRoutes from './routes/import.route';

import successHandler from './middlewares/success.middleware';
import errorHandler from './middlewares/error.middleware';
import cors from "cors";

const app = express();

app.use(
    cors({
        origin: ["http://localhost:3001"],
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
        credentials: false, // kalau perlu cookie / session
    })
);

app.use('/import', importRoutes);

app.use(express.json({ limit: "20mb", }));
app.use(express.urlencoded({ extended: true }));
app.use(successHandler);
app.use('/internal', internalRoutes)
app.use('/student', studentRoutes);
app.use('/parent', parentRoutes);
app.use('/violation', studentViolationRoutes);
app.use('/achievement', studentAchievementRoutes);
app.use('/conseling', studentConselingRoutes);
app.use('/registration', registrationRoutes);
app.use('/document', studentDocumentRoutes);
app.use('/export', exportRoutes);
app.use('/report', reportRoutes);

// Error handler
app.use(errorHandler);

export default app;