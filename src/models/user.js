const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Account = require('./account');
const Wish = require('./wish');
const ProofOfLife = require('./proofOfLife');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// Associate User with Account
User.hasOne(Account, { foreignKey: 'userId', onDelete: 'CASCADE' });
Account.belongsTo(User, { foreignKey: 'userId' });

// Associate User with Wish
User.hasMany(Wish, { foreignKey: 'userId', onDelete: 'CASCADE' });
Wish.belongsTo(User, { foreignKey: 'userId' });

// Associate User with ProofOfLife
User.hasMany(ProofOfLife, { foreignKey: 'userId', onDelete: 'CASCADE' });
ProofOfLife.belongsTo(User, { foreignKey: 'userId' });

module.exports = User;
