const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// Public routes
router.get('/', eventController.getEvents);
router.get('/:id', eventController.getEventById);

// Protected routes (Organisateur)
router.post('/', [authMiddleware, roleMiddleware(['ORGANISATEUR', 'ADMIN']), upload.single('image')], eventController.createEvent);
router.get('/my/events', [authMiddleware, roleMiddleware(['ORGANISATEUR'])], eventController.getMyEvents);
router.put('/:id', [authMiddleware, roleMiddleware(['ORGANISATEUR', 'ADMIN'])], eventController.updateEvent);
router.delete('/:id', [authMiddleware, roleMiddleware(['ORGANISATEUR', 'ADMIN'])], eventController.deleteEvent);
router.put('/:id/publish', [authMiddleware, roleMiddleware(['ORGANISATEUR'])], eventController.publishEvent);

// Admin routes
router.put('/:id/validate', [authMiddleware, roleMiddleware(['ADMIN'])], eventController.validateEvent);

module.exports = router;
