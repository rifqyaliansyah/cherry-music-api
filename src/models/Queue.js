const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Queue = sequelize.define('Queue', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        }
    },
    name: {
        type: DataTypes.STRING,
        defaultValue: 'My Queue'
    },
    currentIndex: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    shuffle: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    repeat: {
        type: DataTypes.ENUM('none', 'one', 'all'),
        defaultValue: 'none'
    },
    originalOrder: {
        type: DataTypes.JSONB,
        defaultValue: []
    }
}, {
    timestamps: true
});

module.exports = Queue;