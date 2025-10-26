const express = require('express');
const router = express.Router();
const atmController = require('../controllers/atmController');

// ATM routes
router.get('/atms', atmController.getAllATMs);
router.get('/atms/:id', atmController.getATMById);

module.exports = router;

