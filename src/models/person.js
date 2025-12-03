const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { encrypt, decrypt } = require('../utils/encryption');

const Person = sequelize.define('Person', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  cpfCnpjNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    set(value) {
      if (value) {
        this.setDataValue('cpfCnpjNumber', encrypt(value)); // Encrypt cpf or cnpf to get more security
      }
    },
    get() {
      const rawValue = this.getDataValue('cpfCnpjNumber');
      if (!rawValue) return null;
      return decrypt(rawValue);
    },
  },
  blocked: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  },
});

module.exports = Person;
