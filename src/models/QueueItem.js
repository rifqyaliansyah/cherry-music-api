const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const QueueItem = sequelize.define('QueueItem', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    queueId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'Queues',
            key: 'id'
        }
    },
    trackId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    trackData: {
        type: DataTypes.JSONB,
        allowNull: false
    },
    position: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    timestamps: true
});

module.exports = QueueItem;