const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Person = require('./person');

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

// Associate User with Person
User.hasMany(Person, { foreignKey: 'userId', onDelete: 'CASCADE' });
Person.belongsTo(User, { foreignKey: 'userId' });

module.exports = User;
