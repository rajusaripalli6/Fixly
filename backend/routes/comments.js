const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Notification = require('../models/Notification');
const Problem = require('../models/Problem');
const { protect } = require('../middleware/auth');

// @desc    Get comments for a problem
// @route   GET /api/comments/:problemId
// @access  Private
router.get('/:problemId', protect, async (req, res) => {
  try {
    const comments = await Comment.find({ problem: req.params.problemId })
      .populate('user', 'fullName avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: comments.length, data: comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Add comment to problem
// @route   POST /api/comments/:problemId
// @access  Private
router.post('/:problemId', protect, async (req, res) => {
  try {
    const { text } = req.body;

    const comment = await Comment.create({
      problem: req.params.problemId,
      user: req.user.id,
      text
    });

    await comment.populate('user', 'fullName avatar');

    // Create notification for problem poster
    const problem = await Problem.findById(req.params.problemId);
    if (problem.poster.toString() !== req.user.id) {
      await Notification.create({
        recipient: problem.poster,
        sender: req.user.id,
        type: 'newComment',
        problem: problem._id,
        message: `${req.user.fullName} commented on your problem "${problem.title}"`
      });
    }

    res.status(201).json({ success: true, data: comment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
