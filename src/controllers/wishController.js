const Wish = require('../models/wish');
const StatusEnum = require('../constants/statusEnum');

exports.getAllWishes = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;

  try {
    const { rows: wishes, count: totalItems } = await Wish.findAndCountAll({
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    const totalPages = Math.ceil(totalItems / limit);

    res.status(200).json({
      wishes,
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

exports.createWish = async (req, res) => {
  const { text, contacts, status } = req.body;
  try {
    const wish = await Wish.create({
      text,
      contacts,
      status: status || StatusEnum.ACTIVE,
    });
    res.status(201).json({
      message: 'Wish created successfully',
      wish,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateWish = async (req, res) => {
  const { text, contacts, status } = req.body;
  try {
    const wish = await Wish.findByPk(req.params.id);
    if (!wish) {
      return res.status(404).json({ message: 'Wish not found' });
    }
    wish.text = text;
    wish.contacts = contacts;
    wish.status = status || StatusEnum.ACTIVE;
    await wish.save();
    res.status(200).json({
      message: 'Wish updated successfully',
      wish,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteWish = async (req, res) => {
  try {
    const wish = await Wish.findByPk(req.params.id);
    if (!wish) {
      return res.status(404).json({ message: 'Wish not found' });
    }
    await wish.destroy();
    res.status(200).json({ message: 'Wish deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
