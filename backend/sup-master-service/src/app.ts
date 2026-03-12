import express from 'express';

import provinceRoutes from './routes/province.route';
import cityRoutes from './routes/city.route';
import districtRoutes from './routes/district.route';
import villageRoutes from './routes/village.route';
import imageRoutes from './routes/image.route';
import fileRoutes from './routes/file.route';
import notificationRoutes from './routes/notification.route';
import wareportRouters from './routes/wareport.route';
import configRoutes from './routes/configs.route';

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

app.use(express.json({ limit: "20mb" }));
app.use(successHandler);
app.use('/province', provinceRoutes);
app.use('/city', cityRoutes);
app.use('/district', districtRoutes);
app.use('/village', villageRoutes);
app.use('/image', imageRoutes);
app.use('/file', fileRoutes);
app.use('/notification', notificationRoutes);
app.use('/wa', wareportRouters);
app.use('/config', configRoutes);


// Error handler
app.use(errorHandler);

export default app;