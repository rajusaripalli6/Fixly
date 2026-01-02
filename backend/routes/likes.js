const express = require('express');
const router = express.Router();
const Like = require('../models/Like');
const Problem = require('../models/Problem');
const Notification = require('../models/Notification');
const { protect } = require('../middleware/auth');

// @desc    Toggle like on problem
// @route   POST /api/likes/:problemId
// @access  Private
router.post('/:problemId', protect, async (req, res) => {
  try {
    const existingLike = await Like.findOne({
      problem: req.params.problemId,
      user: req.user.id
    });

    if (existingLike) {
      // Unlike
      await existingLike.deleteOne();
      await Problem.findByIdAndUpdate(req.params.problemId, {
        $inc: { likesCount: -1 }
      });

      return res.status(200).json({ success: true, liked: false });
    } else {
      // Like
      await Like.create({
        problem: req.params.problemId,
        user: req.user.id
      });

      await Problem.findByIdAndUpdate(req.params.problemId, {
        $inc: { likesCount: 1 }
      });

      // Create notification for problem poster
      const problem = await Problem.findById(req.params.problemId);
      if (problem.poster.toString() !== req.user.id) {
        await Notification.create({
          recipient: problem.poster,
          sender: req.user.id,
          type: 'newLike',
          problem: problem._id,
          message: `${req.user.fullName} liked your problem "${problem.title}"`
        });
      }

      return res.status(201).json({ success: true, liked: true });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Check if user liked problem
// @route   GET /api/likes/:problemId/check
// @access  Private
router.get('/:problemId/check', protect, async (req, res) => {
  try {
    const like = await Like.findOne({
      problem: req.params.problemId,
      user: req.user.id
    });

    res.status(200).json({ success: true, liked: !!like });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
