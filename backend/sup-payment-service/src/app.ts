import express from 'express';
import invoiceRoutes from './routes/invoice.route';
import paymentTypeRoutes from './routes/payment-type.route';
import virtualRoutes from './routes/virtual-account.route';
import sppRoutes from './routes/spp.route';
import successHandler from './middlewares/success.middleware';
import errorHandler from './middlewares/error.middleware';
import cors from "cors";

const app = express();

app.use(
    cors({
        origin: ["http://localhost:3001"],
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
        credentials: false,
    })
);

app.use(express.json({ limit: "5mb" }));
app.use(successHandler);
app.use('/invoice', invoiceRoutes);
app.use('/payment-type', paymentTypeRoutes);
app.use('/spp', sppRoutes);
app.use('/virtual', virtualRoutes);

// Error handler
app.use(errorHandler);

export default app;