const User = require('./User');
const Queue = require('./Queue');
const QueueItem = require('./QueueItem');
const Lyrics = require('./Lyrics');
const LyricLine = require('./LyricLine');
const Favorite = require('./Favorite');
const PlayHistory = require('./PlayHistory');

// User associations
User.hasMany(Queue, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(Favorite, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(PlayHistory, { foreignKey: 'userId', onDelete: 'CASCADE' });

// Queue associations
Queue.belongsTo(User, { foreignKey: 'userId' });
Queue.hasMany(QueueItem, { foreignKey: 'queueId', onDelete: 'CASCADE' });

// QueueItem associations
QueueItem.belongsTo(Queue, { foreignKey: 'queueId' });

// Lyrics associations
Lyrics.hasMany(LyricLine, { foreignKey: 'lyricsId', onDelete: 'CASCADE', as: 'lines' });

// LyricLine associations
LyricLine.belongsTo(Lyrics, { foreignKey: 'lyricsId' });

// Favorite associations
Favorite.belongsTo(User, { foreignKey: 'userId' });

// PlayHistory associations
PlayHistory.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
  User,
  Queue,
  QueueItem,
  Lyrics,
  LyricLine,
  Favorite,
  PlayHistory
};