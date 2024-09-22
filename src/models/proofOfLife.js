const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProofOfLife = sequelize.define('ProofOfLife', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  lastProof: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  nextProof: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});

module.exports = ProofOfLife;
