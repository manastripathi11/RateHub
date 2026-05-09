const { Store, User, Rating, sequelize } = require('../models');

exports.createStore = async (req, res, next) => {
  try {
    const { name, address, ownerId } = req.body;
    const store = await Store.create({ name, address, ownerId });
    res.status(201).json(store);
  } catch (error) {
    next(error);
  }
};

exports.getAllStores = async (req, res, next) => {
  try {
    const stores = await Store.findAll({
      include: [
        { model: Rating, as: 'ratings', attributes: [] }
      ],
      attributes: {
        include: [
          [sequelize.fn('AVG', sequelize.col('ratings.rating')), 'averageRating']
        ]
      },
      group: ['Store.id']
    });
    res.json(stores);
  } catch (error) {
    next(error);
  }
};

exports.getStoreOwnerDashboard = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const stores = await Store.findAll({
      where: { ownerId },
      include: [
        { 
          model: Rating, 
          as: 'ratings',
          include: [{ model: User, as: 'user', attributes: ['name', 'email'] }]
        }
      ],
      attributes: {
        include: [
          [sequelize.fn('AVG', sequelize.col('ratings.rating')), 'averageRating']
        ]
      },
      group: ['Store.id', 'ratings.id', 'ratings->user.id']
    });
    res.json(stores);
  } catch (error) {
    next(error);
  }
};
