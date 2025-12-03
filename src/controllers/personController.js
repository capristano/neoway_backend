const Person = require('../models/person');
const { isValidCpfOrCnpj } = require('../utils/cpfCnpjValidator');

exports.getPeople = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    sortBy = 'name',
    sortOrder = 'asc',
  } = req.query;
  const pageNumber = parseInt(page, 10) || 1;
  const limitNumber = parseInt(limit, 10) || 10;
  const offset = (pageNumber - 1) * limitNumber;
  const userId = req.user.id;

  const allowedSortFields = ['name', 'cpfCnpjNumber', 'blocked'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'name';
  const orderDirection =
    String(sortOrder).toLowerCase() === 'desc' ? 'DESC' : 'ASC';

  try {
    const { rows: people, count: totalItems } = await Person.findAndCountAll({
      where: { userId },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortField, orderDirection]],
    });

    const totalPages = Math.ceil(totalItems / limit);

    res.status(200).json({
      people,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        itemsPerPage: parseInt(limit),
        totalItems,
      },
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.createPerson = async (req, res) => {
  const { name, cpfCnpjNumber, blocked } = req.body;
  const userId = req.user.id;

  try {
    if (!cpfCnpjNumber || !isValidCpfOrCnpj(cpfCnpjNumber)) {
      return res.status(400).json({
        error: 'Invalid CPF or CNPJ',
      });
    }

    const person = await Person.create({
      userId,
      name,
      cpfCnpjNumber,
      blocked,
    });

    res.status(201).json({
      message: 'Person created successfully',
      person,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updatePerson = async (req, res) => {
  const { name, blocked } = req.body;
  const id = req.params.id;
  const userId = req.user.id;

  try {
    const person = await Person.findOne({ where: { id, userId } });
    if (!person) {
      return res.status(404).json({ message: 'Person not found' });
    }

    person.name = name;
    person.blocked = blocked;
    await person.save();

    res.status(200).json({
      message: 'Person updated successfully',
      person,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deletePerson = async (req, res) => {
  const id = req.params.id;
  const userId = req.user.id;

  try {
    const person = await Person.findOne({ where: { id, userId } });
    if (!person) {
      return res.status(404).json({ message: 'Person not found' });
    }

    await person.destroy();
    res.status(200).json({ message: 'Person deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.validateCpfOrCnpj = async (req, res) => {
  const { value } = req.body;
  try {
    const isValid = isValidCpfOrCnpj(value);
    res.status(200).json({
      value,
      isValid,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
