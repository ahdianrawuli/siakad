const express = require('express');
const app = express();
const dotenv = require('dotenv');
const curriculumRoutes = require('./src/routes/curriculumRoutes');
const config = require('./src/config/db');
const { Pool } = require('pg');
const pool = new Pool(config);

dotenv.config();

const cors = require('cors');

app.use(cors({
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());
app.use('/api/v1/curriculum-management', curriculumRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));