const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const PlayHistory = sequelize.define('PlayHistory', {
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
    trackId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    trackData: {
        type: DataTypes.JSONB
    },
    playedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    duration: {
        type: DataTypes.INTEGER,
        comment: 'Play duration in seconds'
    }
}, {
    timestamps: true
});

module.exports = PlayHistory;