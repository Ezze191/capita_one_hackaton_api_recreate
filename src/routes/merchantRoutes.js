const express = require('express');
const router = express.Router();
const merchantController = require('../controllers/merchantController');

// Merchant routes
router.get('/merchants', merchantController.getAllMerchants);
router.get('/merchants/:id', merchantController.getMerchantById);
router.post('/merchants', merchantController.createMerchant);
router.put('/merchants/:id', merchantController.updateMerchant);

module.exports = router;

