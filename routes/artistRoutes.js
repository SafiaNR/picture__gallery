const express = require('express');
const router = express.Router();

const { artistInfo } = require('../controllers/artistController.js');

router.get('/', artistInfo);

module.exports = router;