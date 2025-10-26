const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');

// Loan routes
router.get('/loans/:id', loanController.getLoanById);
router.put('/loans/:id', loanController.updateLoan);
router.delete('/loans/:id', loanController.deleteLoan);

// Account-Loan routes
router.get('/accounts/:id/loans', loanController.getLoansByAccountId);
router.post('/accounts/:id/loans', loanController.createLoan);

module.exports = router;

