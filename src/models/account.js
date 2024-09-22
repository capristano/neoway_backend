const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { encrypt } = require('../utils/encryption');
const PlanEnum = require('../constants/planEnum');

const Account = sequelize.define('Account', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  subscriptionPlan: {
    type: DataTypes.ENUM(Object.values(PlanEnum)),
    defaultValue: PlanEnum.FREE, // Default plan is 'free'
    allowNull: false,
  },
  cardNumber: {
    type: DataTypes.STRING,
    allowNull: true,
    set(value) {
      if (value) {
        this.setDataValue('cardNumber', encrypt(value)); // Encrypt card number before saving
      }
    },
  },
  expiryDate: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  cvv: {
    type: DataTypes.STRING,
    allowNull: true,
    set(value) {
      if (value) {
        this.setDataValue('cvv', encrypt(value)); // Encrypt CVV before saving
      }
    },
  },
});

module.exports = Account;
