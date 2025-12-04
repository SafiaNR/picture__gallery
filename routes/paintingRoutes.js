const express = require('express');
const router = express.Router();

const {
  getPaintings,
  getPaintingById,
  getPaintingsByGenre,
  getFeaturedPaintings
} = require('../controllers/paintingController');

router.get('/', getPaintings);

router.get('/featured', getFeaturedPaintings);

router.get('/genre/:genre', getPaintingsByGenre);

router.get('/:id', getPaintingById);

module.exports = router;