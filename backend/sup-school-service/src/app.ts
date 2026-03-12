import express from 'express';
import schoolRoutes from './routes/school.route';
import teacherRoutes from './routes/teacher.route';
import staffRoutes from './routes/staff.route';
import schoolFacilityRoutes from './routes/school-facility.route';
import schoolStructureRoutes from './routes/school-structure.route';
import ppdbRoutes from './routes/ppdb.route';
import classRoutes from './routes/class.route';
import templateRoutes from './routes/template.route';
import dormitoryRoutes from './routes/dormitory.route'
import extracurricularRoutes from './routes/extracurricular.route'
import positionRoutes from './routes/position.route';
import schoolConfigRoutes from './routes/school-config.route';
import schoolRegistrationPathRoutes from './routes/school-registration-path.route';
import successHandler from './middlewares/success.middleware';
import errorHandler from './middlewares/error.middleware';
import cors from "cors";

const app = express();

app.use(
    cors({
        origin: ["http://localhost:3001"],
        // origin: ["*"],
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
        credentials: false,
    })
);

app.use(express.json({ limit: "5mb" }));
app.use(successHandler);
app.use('/school', schoolRoutes);
app.use('/teacher', teacherRoutes);
app.use('/staff', staffRoutes);
app.use('/facility', schoolFacilityRoutes);
app.use('/school-structure', schoolStructureRoutes);
app.use('/ppdb', ppdbRoutes);
app.use('/class', classRoutes);
app.use('/template', templateRoutes);
app.use('/dormitory', dormitoryRoutes);
app.use('/extracurricular', extracurricularRoutes);
app.use('/position', positionRoutes);
app.use('/school-registration-path', schoolRegistrationPathRoutes);
app.use('/config', schoolConfigRoutes);

// Error handler
app.use(errorHandler);

export default app;