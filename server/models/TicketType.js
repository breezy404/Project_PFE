const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TicketType = sequelize.define('TicketType', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nom: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    prix: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    event_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'ticket_types',
    timestamps: false, // No timestamps in schema
});

module.exports = TicketType;
