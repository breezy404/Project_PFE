const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, reservationController.createReservation);
router.post('/create-payment-intent', authMiddleware, reservationController.createPaymentIntent);
router.post('/confirm', authMiddleware, reservationController.confirmReservation);
router.get('/my', authMiddleware, reservationController.getMyReservations);

module.exports = router;
