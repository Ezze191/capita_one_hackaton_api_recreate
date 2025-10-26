const express = require('express');
const router = express.Router();
const dataController = require('../controllers/dataController');

// Data routes
router.delete('/data', dataController.deleteData);

module.exports = router;

