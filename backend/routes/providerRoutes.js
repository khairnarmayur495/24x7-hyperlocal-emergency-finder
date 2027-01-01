const express = require('express');
const router = express.Router();
const { toggleOpen, getProviderStatus } = require('../controllers/providerController');

router.post('/toggle-open', toggleOpen);
router.get('/status/:serviceId', getProviderStatus);

module.exports = router;