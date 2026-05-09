const { Rating } = require('../models');

exports.submitRating = async (req, res, next) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    let existingRating = await Rating.findOne({ where: { userId, storeId } });

    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();
      return res.json({ message: 'Rating updated successfully', rating: existingRating });
    }

    const newRating = await Rating.create({ userId, storeId, rating });
    res.status(201).json({ message: 'Rating submitted successfully', rating: newRating });
  } catch (error) {
    next(error);
  }
};

exports.getUserRatings = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const ratings = await Rating.findAll({ where: { userId } });
    res.json(ratings);
  } catch (error) {
    next(error);
  }
};
