const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ticket = sequelize.define('Ticket', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    qr_code: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    pdf_path: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    statut: {
        type: DataTypes.ENUM('valide', 'utilise'),
        defaultValue: 'valide',
    },
    reservation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    ticket_type_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'tickets',
    timestamps: false,
});

module.exports = Ticket;
