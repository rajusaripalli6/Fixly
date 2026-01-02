const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  text: {
    type: String,
    required: [true, 'Comment cannot be empty']
  }
}, {
  timestamps: true
});

// Update problem's comment count
commentSchema.post('save', async function() {
  await mongoose.model('Problem').findByIdAndUpdate(
    this.problem,
    { $inc: { commentsCount: 1 } }
  );
});

module.exports = mongoose.model('Comment', commentSchema);
