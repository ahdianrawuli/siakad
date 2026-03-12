const express = require('express');
const app = express();
const dotenv = require('dotenv');
const absenceRoutes = require('./src/routes/absenceRoutes');
const config = require('./src/config/db');
const { Pool } = require('pg');
const pool = new Pool(config);

dotenv.config();

app.use(express.json());
app.use('/api/v1/absence-management', absenceRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));