const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.get('/stats', [authMiddleware, roleMiddleware(['ADMIN'])], adminController.getDashboardStats);

module.exports = router;
