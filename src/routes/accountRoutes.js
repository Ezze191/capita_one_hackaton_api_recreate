const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');

// Account routes
router.get('/accounts', accountController.getAllAccounts);
router.get('/accounts/:id', accountController.getAccountById);
router.put('/accounts/:id', accountController.updateAccount);
router.delete('/accounts/:id', accountController.deleteAccount);

// Customer-Account routes
router.get('/customers/:id/accounts', accountController.getAccountsByCustomerId);
router.post('/customers/:id/accounts', accountController.createAccount);

module.exports = router;

