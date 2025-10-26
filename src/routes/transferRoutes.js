const express = require('express');
const router = express.Router();
const transferController = require('../controllers/transferController');

// Transfer routes
router.get('/transfers/:transferId', transferController.getTransferById);
router.put('/transfers/:transferId', transferController.updateTransfer);
router.delete('/transfers/:transferId', transferController.deleteTransfer);

// Account-Transfer routes
router.get('/accounts/:id/transfers', transferController.getTransfersByAccountId);
router.post('/accounts/:id/transfers', transferController.createTransfer);

module.exports = router;

