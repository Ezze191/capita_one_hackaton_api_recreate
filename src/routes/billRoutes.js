const express = require('express');
const router = express.Router();
const billController = require('../controllers/billController');

// Bill routes
router.get('/bills/:billId', billController.getBillById);
router.put('/bills/:billId', billController.updateBill);
router.delete('/bills/:billId', billController.deleteBill);

// Account-Bill routes
router.get('/accounts/:id/bills', billController.getBillsByAccountId);
router.post('/accounts/:id/bills', billController.createBill);

// Customer-Bill routes
router.get('/customers/:id/bills', billController.getBillsByCustomerId);

module.exports = router;

