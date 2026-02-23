const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EventImage = sequelize.define('EventImage', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    image_path: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    event_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'event_images',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false, // No updated_at in the prompt schema
});

module.exports = EventImage;
