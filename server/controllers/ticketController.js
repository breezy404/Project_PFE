const { Ticket, Reservation, User, Event, TicketType } = require('../models');

exports.verifyTicket = async (req, res) => {
    try {
        const { qr_code } = req.body;

        const ticket = await Ticket.findOne({
            where: { qr_code },
            include: [
                {
                    model: Reservation,
                    as: 'reservation',
                    include: [{ model: User, as: 'user' }]
                },
                {
                    model: TicketType,
                    as: 'ticketType',
                    include: [{ model: Event, as: 'event' }]
                }
            ]
        });

        if (!ticket) {
            return res.status(404).json({ valid: false, message: 'Ticket not found' });
        }

        if (ticket.statut === 'utilise') {
            return res.status(400).json({ valid: false, message: 'Ticket already used', ticket });
        }

        // Update status
        ticket.statut = 'utilise';
        await ticket.save();

        res.json({
            valid: true,
            message: 'Ticket valid and verified',
            ticket
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
