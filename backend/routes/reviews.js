const express = require('express');
const router = express.Router({ mergeParams: true });
const Review = require('../models/Review');
const Company = require('../models/Company');

// GET /api/companies/:id/reviews — list reviews with sort
router.get('/', async (req, res) => {
  try {
    const { sort } = req.query;

    let sortOption = {};
    if (sort === 'date_desc' || !sort) sortOption = { createdAt: -1 };
    else if (sort === 'date_asc') sortOption = { createdAt: 1 };
    else if (sort === 'rating_desc') sortOption = { rating: -1 };
    else if (sort === 'rating_asc') sortOption = { rating: 1 };
    else if (sort === 'likes') sortOption = { likes: -1 };
    else if (sort === 'dislikes') sortOption = { dislikes: -1 };

    const reviews = await Review.find({ company: req.params.id }).sort(sortOption);

    const total = reviews.length;
    const avgRating =
      total > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / total : 0;

    res.json({
      avgRating: Math.round(avgRating * 10) / 10,
      total,
      reviews,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/companies/:id/reviews — add a review
router.post('/', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });

    const { fullName, subject, reviewText, rating } = req.body;
    const review = new Review({
      company: req.params.id,
      fullName,
      subject,
      reviewText,
      rating,
    });
    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH /api/companies/:id/reviews/:reviewId/like — like a review
router.patch('/:reviewId/like', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.reviewId,
      { $inc: { likes: 1 } },
      { new: true }
    );
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/companies/:id/reviews/:reviewId/dislike — dislike a review
router.patch('/:reviewId/dislike', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.reviewId,
      { $inc: { dislikes: 1 } },
      { new: true }
    );
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
