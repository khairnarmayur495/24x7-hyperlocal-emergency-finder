const express = require('express');
const router = express.Router();
const { getNearbyServices, getCategories } = require('../controllers/serviceController');

router.get('/services/nearby', getNearbyServices);
router.get('/categories', getCategories);

module.exports = router;