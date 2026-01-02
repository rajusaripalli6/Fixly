const Problem = require('../models/Problem');
const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc    Get all problems
// @route   GET /api/problems
// @access  Private
exports.getProblems = async (req, res) => {
  try {
    const { status, category, tab } = req.query;
    let filter = {};

    if (tab === 'accepted') {
      filter = { solver: req.user.id, status: 'in_progress' };
    } else if (tab === 'solved') {
      filter = { status: 'solved' };
    } else {
      // All problems - open or in_progress
      filter = { status: { $in: ['open', 'in_progress'] } };
    }

    if (category) filter.category = category;

    const problems = await Problem.find(filter)
      .populate('poster', 'fullName avatar')
      .populate('solver', 'fullName avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: problems.length, data: problems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single problem
// @route   GET /api/problems/:id
// @access  Private
exports.getProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id)
      .populate('poster', 'fullName email avatar stats')
      .populate('solver', 'fullName email avatar stats');

    if (!problem) {
      return res.status(404).json({ success: false, message: 'Problem not found' });
    }

    res.status(200).json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new problem
// @route   POST /api/problems
// @access  Private
exports.createProblem = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    const problem = await Problem.create({
      title,
      description,
      category,
      poster: req.user.id,
      images: req.files ? req.files.map(file => file.path) : []
    });

    res.status(201).json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Accept problem (assign solver)
// @route   PUT /api/problems/:id/accept
// @access  Private
exports.acceptProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ success: false, message: 'Problem not found' });
    }

    if (problem.status !== 'open') {
      return res.status(400).json({ success: false, message: 'Problem is not open' });
    }

    problem.solver = req.user.id;
    problem.status = 'in_progress';
    await problem.save();

    // Create notification for poster
    await Notification.create({
      recipient: problem.poster,
      sender: req.user.id,
      type: 'problemAccepted',
      problem: problem._id,
      message: `${req.user.fullName} accepted your problem "${problem.title}"`
    });

    res.status(200).json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark problem as solved
// @route   PUT /api/problems/:id/solve
// @access  Private
exports.solveProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ success: false, message: 'Problem not found' });
    }

    // Only poster or solver can mark as solved
    if (problem.poster.toString() !== req.user.id && problem.solver?.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    problem.status = 'solved';
    problem.solvedAt = Date.now();
    await problem.save();

    // Update solver's stats
    if (problem.solver) {
      await User.findByIdAndUpdate(problem.solver, {
        $inc: { 'stats.problemsSolved': 1 }
      });
    }

    // Create notifications
    if (problem.solver) {
      await Notification.create({
        recipient: problem.solver,
        sender: req.user.id,
        type: 'problemSolved',
        problem: problem._id,
        message: `Problem "${problem.title}" has been marked as solved`
      });
    }

    res.status(200).json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
