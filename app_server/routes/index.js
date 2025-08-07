const express = require('express');
const router = express.Router();
const ctrlMain = require('../controllers/main');  // import controller

// Use controller function for route
router.get('/', ctrlMain.index);

module.exports = router;