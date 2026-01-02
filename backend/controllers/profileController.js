const User = require('../models/User');
const Problem = require('../models/Problem');
const Solution = require('../models/Solution');
const Rating = require('../models/Rating');

// @desc    Get user profile
// @route   GET /api/profile/:userId
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Get user's problems
    const problemsPosted = await Problem.find({ poster: user._id }).sort({ createdAt: -1 });
    const problemsSolved = await Problem.find({ solver: user._id, status: 'solved' }).sort({ solvedAt: -1 });

    // Get user's ratings
    const ratings = await Rating.find({ ratedUser: user._id })
      .populate('rater', 'fullName avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        user,
        problemsPosted,
        problemsSolved,
        ratings
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { fullName, bio, skills, prototypeLinks } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { fullName, bio, skills, prototypeLinks },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add rating to user
// @route   POST /api/profile/:userId/rate
// @access  Private
exports.rateUser = async (req, res) => {
  try {
    const { rating, review, problemId } = req.body;

    // Check if already rated
    const existingRating = await Rating.findOne({
      ratedUser: req.params.userId,
      rater: req.user.id,
      problem: problemId
    });

    if (existingRating) {
      return res.status(400).json({ success: false, message: 'You have already rated this user for this problem' });
    }

    const newRating = await Rating.create({
      ratedUser: req.params.userId,
      rater: req.user.id,
      problem: problemId,
      rating,
      review
    });

    res.status(201).json({ success: true, data: newRating });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
