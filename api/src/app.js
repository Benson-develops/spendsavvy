const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.route');
const app = express();
require('dotenv').config({path: '../.env'});

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

module.exports = app;