require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const accountRoutes = require('./routes/accountRoutes');
const customerRoutes = require('./routes/customerRoutes');
const billRoutes = require('./routes/billRoutes');
const atmRoutes = require('./routes/atmRoutes');
const branchRoutes = require('./routes/branchRoutes');
const depositRoutes = require('./routes/depositRoutes');
const loanRoutes = require('./routes/loanRoutes');
const merchantRoutes = require('./routes/merchantRoutes');
const purchaseRoutes = require('./routes/purchaseRoutes');
const transferRoutes = require('./routes/transferRoutes');
const withdrawalRoutes = require('./routes/withdrawalRoutes');
const dataRoutes = require('./routes/dataRoutes');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// API Routes
app.use('/api', accountRoutes);
app.use('/api', customerRoutes);
app.use('/api', billRoutes);
app.use('/api', atmRoutes);
app.use('/api', branchRoutes);
app.use('/api', depositRoutes);
app.use('/api', loanRoutes);
app.use('/api', merchantRoutes);
app.use('/api', purchaseRoutes);
app.use('/api', transferRoutes);
app.use('/api', withdrawalRoutes);
app.use('/api', dataRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Capital One API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Capital One API',
    version: '1.0.0',
    endpoints: {
      accounts: '/api/accounts',
      customers: '/api/customers',
      bills: '/api/bills',
      atms: '/api/atms',
      branches: '/api/branches',
      deposits: '/api/deposits',
      loans: '/api/loans',
      merchants: '/api/merchants',
      purchases: '/api/purchases',
      transfers: '/api/transfers',
      withdrawals: '/api/withdrawals',
      data: '/api/data'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: 'Route not found',
    fields: req.originalUrl
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`API Documentation available at http://localhost:${PORT}/`);
});

module.exports = app;

