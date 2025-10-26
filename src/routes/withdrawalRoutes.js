const express = require('express');
const router = express.Router();
const withdrawalController = require('../controllers/withdrawalController');

// Withdrawal routes
router.get('/withdrawals/:id', withdrawalController.getWithdrawalById);
router.put('/withdrawals/:id', withdrawalController.updateWithdrawal);
router.delete('/withdrawals/:id', withdrawalController.deleteWithdrawal);

// Account-Withdrawal routes
router.get('/accounts/:id/withdrawals', withdrawalController.getWithdrawalsByAccountId);
router.post('/accounts/:id/withdrawals', withdrawalController.createWithdrawal);

module.exports = router;

