const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Event = sequelize.define('Event', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    titre: {
        type: DataTypes.STRING(200),
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    date_event: {
        type: DataTypes.DATE, // Maps to DATETIME in MySQL
        allowNull: false,
    },
    lieu: {
        type: DataTypes.STRING(200),
        allowNull: false,
    },
    categorie: {
        type: DataTypes.STRING(100),
    },
    capacite: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    prix_base: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('draft', 'published', 'validated'),
        defaultValue: 'draft',
    },
    organisateur_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'events',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});

module.exports = Event;
