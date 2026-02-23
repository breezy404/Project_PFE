const sequelize = require('../config/database');
const User = require('./User');
const Event = require('./Event');
const EventImage = require('./EventImage');
const TicketType = require('./TicketType');
const Reservation = require('./Reservation');
const Ticket = require('./Ticket');
const Payment = require('./Payment');

// Associations

// User <-> Event (Organisateur)
User.hasMany(Event, { foreignKey: 'organisateur_id', as: 'events' });
Event.belongsTo(User, { foreignKey: 'organisateur_id', as: 'organisateur' });

// Event <-> EventImage
Event.hasMany(EventImage, { foreignKey: 'event_id', as: 'images' });
EventImage.belongsTo(Event, { foreignKey: 'event_id', as: 'event' });

// Event <-> TicketType
Event.hasMany(TicketType, { foreignKey: 'event_id', as: 'ticketTypes' });
TicketType.belongsTo(Event, { foreignKey: 'event_id', as: 'event' });

// User <-> Reservation
User.hasMany(Reservation, { foreignKey: 'user_id', as: 'reservations' });
Reservation.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Reservation <-> Ticket
Reservation.hasMany(Ticket, { foreignKey: 'reservation_id', as: 'tickets' });
Ticket.belongsTo(Reservation, { foreignKey: 'reservation_id', as: 'reservation' });

// TicketType <-> Ticket
TicketType.hasMany(Ticket, { foreignKey: 'ticket_type_id', as: 'tickets' });
Ticket.belongsTo(TicketType, { foreignKey: 'ticket_type_id', as: 'ticketType' });

// Reservation <-> Payment
Reservation.hasMany(Payment, { foreignKey: 'reservation_id', as: 'payments' });
Payment.belongsTo(Reservation, { foreignKey: 'reservation_id', as: 'reservation' });

module.exports = {
    sequelize,
    User,
    Event,
    EventImage,
    TicketType,
    Reservation,
    Ticket,
    Payment,
};
