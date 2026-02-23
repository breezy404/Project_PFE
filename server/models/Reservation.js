const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Reservation = sequelize.define('Reservation', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    date_reservation: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    statut: {
        type: DataTypes.ENUM('en_attente', 'payee', 'annulee'),
        defaultValue: 'en_attente',
    },
    total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'reservations',
    timestamps: false, // Schema only has date_reservation
});

module.exports = Reservation;
