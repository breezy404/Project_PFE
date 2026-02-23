const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Verify ticket (Admin or Organizer)
router.post('/verify', [authMiddleware, roleMiddleware(['ADMIN', 'ORGANISATEUR'])], ticketController.verifyTicket);

module.exports = router;
