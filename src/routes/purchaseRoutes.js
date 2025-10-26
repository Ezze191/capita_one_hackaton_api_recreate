const express = require('express');
const router = express.Router();
const purchaseController = require('../controllers/purchaseController');

// Purchase routes
router.get('/purchases/:id', purchaseController.getPurchaseById);
router.put('/purchases/:id', purchaseController.updatePurchase);
router.delete('/purchases/:id', purchaseController.deletePurchase);

// Account-Purchase routes
router.get('/accounts/:id/purchases', purchaseController.getPurchasesByAccountId);
router.post('/accounts/:id/purchases', purchaseController.createPurchase);

// Merchant-Purchase routes
router.get('/merchants/:id/purchases', purchaseController.getPurchasesByMerchantId);
router.get('/merchants/:id/accounts/:accountId/purchases', purchaseController.getPurchasesByMerchantAndAccount);

module.exports = router;

