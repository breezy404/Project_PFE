const { TicketType, Event } = require('../models');

exports.createTicketType = async (req, res) => {
    try {
        const { nom, prix, event_id } = req.body;

        // Verify event ownership
        const event = await Event.findByPk(event_id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.organisateur_id !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const ticketType = await TicketType.create({ nom, prix, event_id });
        res.status(201).json(ticketType);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getTicketTypesByEvent = async (req, res) => {
    try {
        const ticketTypes = await TicketType.findAll({
            where: { event_id: req.params.eventId }
        });
        res.json(ticketTypes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.deleteTicketType = async (req, res) => {
    try {
        const ticketType = await TicketType.findByPk(req.params.id, {
            include: [{ model: Event, as: 'event' }]
        });

        if (!ticketType) return res.status(404).json({ message: 'Ticket Type not found' });

        if (ticketType.event.organisateur_id !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await ticketType.destroy();
        res.json({ message: 'Ticket Type removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
