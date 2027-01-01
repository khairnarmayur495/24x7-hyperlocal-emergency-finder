const express = require('express');
const router = express.Router();
const { submitVerification, getVerificationStats } = require('../controllers/verifyController');

router.post('/', submitVerification);
router.get('/stats/:serviceId', getVerificationStats);

module.exports = router;