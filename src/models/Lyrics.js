const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Lyrics = sequelize.define('Lyrics', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    trackId: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    trackTitle: {
        type: DataTypes.STRING,
        allowNull: false
    },
    trackArtist: {
        type: DataTypes.STRING
    },
    language: {
        type: DataTypes.STRING,
        defaultValue: 'en'
    },
    status: {
        type: DataTypes.ENUM('draft', 'published'),
        defaultValue: 'draft'
    }
}, {
    timestamps: true
});

module.exports = Lyrics;