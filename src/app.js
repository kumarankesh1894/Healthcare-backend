const express = require('express');
const app = express();
const authRoutes = require('./routes/auth');
const patientsRoutes = require('./routes/patients');
const doctorsRoutes = require('./routes/doctors');
const mappingsRoutes = require('./routes/mappings');
const errorHandler = require('./middlewares/errorHandler');
const { sequelize } = require('./models');

app.use(express.json());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientsRoutes);
app.use('/api/doctors', doctorsRoutes);
app.use('/api/mappings', mappingsRoutes);

// health
app.get('/', (req, res) => res.json({ message: 'Healthcare API running' }));

// error handler
app.use(errorHandler);

// sync DB (in dev) - careful: force:false ensures we don't drop tables
async function init() {
  await sequelize.sync({ alter: true }); // alter:true updates schema to fit models; for production use migrations
}
init().catch(err => console.error('DB sync error', err));

module.exports = app;
