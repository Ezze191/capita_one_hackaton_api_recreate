const express = require('express');
const router = express.Router();
const depositController = require('../controllers/depositController');

// Deposit routes
router.get('/deposits/:id', depositController.getDepositById);
router.put('/deposits/:id', depositController.updateDeposit);
router.delete('/deposits/:id', depositController.deleteDeposit);

// Account-Deposit routes
router.get('/accounts/:id/deposits', depositController.getDepositsByAccountId);
router.post('/accounts/:id/deposits', depositController.createDeposit);

module.exports = router;

