const express = require('express');
const router = express.Router();
const {
  getProblems,
  getProblem,
  createProblem,
  acceptProblem,
  solveProblem
} = require('../controllers/problemController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
  .get(protect, getProblems)
  .post(protect, upload.array('images', 4), createProblem);

router.get('/:id', protect, getProblem);
router.put('/:id/accept', protect, acceptProblem);
router.put('/:id/solve', protect, solveProblem);

module.exports = router;
