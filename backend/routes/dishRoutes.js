const express = require('express');
const router = express.Router();
const {
  getDishes,
  getDishById,
  createDish,
  updateDish,
  deleteDish,
  togglePublishStatus
} = require('../controllers/dishController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(protect, getDishes)
  .post(protect, createDish);

router.route('/:id')
  .get(protect, getDishById)
  .put(protect, updateDish)
  .delete(protect, deleteDish);

router.route('/:id/toggle')
  .patch(protect, togglePublishStatus);

module.exports = router;
