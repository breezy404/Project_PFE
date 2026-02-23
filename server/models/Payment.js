const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define('Payment', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    montant: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    mode_paiement: {
        type: DataTypes.STRING(50),
    },
    statut: {
        type: DataTypes.ENUM('en_cours', 'reussi', 'echoue'),
        defaultValue: 'en_cours',
    },
    date_paiement: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    reservation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'payments',
    timestamps: false,
});

module.exports = Payment;
