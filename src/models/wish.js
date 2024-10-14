const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const StatusEnum = require('../constants/statusEnum');

const Wish = sequelize.define('Wish', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  // TODO: need more integrity
  // JSON format: [{ type: 'email', contact: 'contact@example.com' }]
  contacts: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM,
    values: Object.values(StatusEnum),
    defaultValue: StatusEnum.ACTIVE,
    allowNull: false,
  },
});

module.exports = Wish;
