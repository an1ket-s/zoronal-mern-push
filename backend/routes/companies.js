const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const Review = require('../models/Review');

// GET /api/companies — list with search, city filter, sort
router.get('/', async (req, res) => {
  try {
    const { search, sort } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    // For rating sort, fetch all then sort in JS (avgRating is computed, not stored)
    let sortOption = {};
    if (sort === 'name') sortOption = { name: 1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };
    else if (sort === 'oldest') sortOption = { createdAt: 1 };
    else sortOption = { name: 1 };

    const companies = await Company.find(filter).sort(sortOption);

    // Attach average rating and review count to each company
    let companiesWithStats = await Promise.all(
      companies.map(async (company) => {
        const reviews = await Review.find({ company: company._id });
        const reviewCount = reviews.length;
        const avgRating =
          reviewCount > 0
            ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
            : 0;
        return {
          ...company.toObject(),
          avgRating: Math.round(avgRating * 10) / 10,
          reviewCount,
        };
      })
    );

    if (sort === 'rating_desc') {
      companiesWithStats.sort((a, b) => b.avgRating - a.avgRating);
    }

    res.json(companiesWithStats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/companies — create a company
router.post('/', async (req, res) => {
  try {
    const { name, location, city, foundedOn, logoUrl, description } = req.body;
    const company = new Company({ name, location, city, foundedOn, logoUrl, description });
    const saved = await company.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/companies/:id — single company with stats
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });

    const reviews = await Review.find({ company: company._id });
    const reviewCount = reviews.length;
    const avgRating =
      reviewCount > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
        : 0;

    res.json({
      ...company.toObject(),
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
