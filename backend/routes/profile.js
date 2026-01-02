const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  rateUser
} = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

router.put('/', protect, updateProfile);
router.get('/:userId', protect, getProfile);
router.post('/:userId/rate', protect, rateUser);

module.exports = router;
