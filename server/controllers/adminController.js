const { User, Event, Reservation, Payment } = require('../models');

exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalEvents = await Event.count();
        const totalReservations = await Reservation.count();

        // Calculate total revenue from successful payments
        const payments = await Payment.findAll({ where: { statut: 'reussi' } });
        const totalRevenue = payments.reduce((acc, curr) => acc + parseFloat(curr.montant), 0);

        res.json({
            totalUsers,
            totalEvents,
            totalReservations,
            totalRevenue
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
