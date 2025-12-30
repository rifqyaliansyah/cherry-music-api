const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const LyricLine = sequelize.define('LyricLine', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    lyricsId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'Lyrics',
            key: 'id'
        }
    },
    lineNumber: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    startTime: {
        type: DataTypes.DECIMAL(10, 3),
        allowNull: false,
        comment: 'Start time in seconds'
    },
    endTime: {
        type: DataTypes.DECIMAL(10, 3),
        allowNull: true,
        comment: 'End time in seconds'
    },
    text: {
        type: DataTypes.TEXT,
        allowNull: false
    }
}, {
    timestamps: true,
    indexes: [
        {
            fields: ['lyricsId', 'lineNumber']
        },
        {
            fields: ['lyricsId', 'startTime']
        }
    ]
});

module.exports = LyricLine;