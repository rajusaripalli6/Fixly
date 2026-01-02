const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Ensure one like per user per problem
likeSchema.index({ problem: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Like', likeSchema);
