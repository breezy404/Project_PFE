const express = require('express');
const router = express.Router();
const ticketTypeController = require('../controllers/ticketTypeController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Public
router.get('/event/:eventId', ticketTypeController.getTicketTypesByEvent);

// Protected
router.post('/', [authMiddleware, roleMiddleware(['ORGANISATEUR', 'ADMIN'])], ticketTypeController.createTicketType);
router.delete('/:id', [authMiddleware, roleMiddleware(['ORGANISATEUR', 'ADMIN'])], ticketTypeController.deleteTicketType);

module.exports = router;
