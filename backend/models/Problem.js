const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description']
  },
  category: {
    type: String,
    required: true,
    enum: ['technology', 'design', 'business', 'education', 'health', 'other']
  },
  images: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['open', 'in_progress', 'solved'],
    default: 'open'
  },
  poster: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  solver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  likesCount: {
    type: Number,
    default: 0
  },
  commentsCount: {
    type: Number,
    default: 0
  },
  solvedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Update poster's stats when problem is created
problemSchema.post('save', async function() {
  if (this.isNew) {
    await mongoose.model('User').findByIdAndUpdate(
      this.poster,
      { $inc: { 'stats.problemsPosted': 1 } }
    );
  }
});

module.exports = mongoose.model('Problem', problemSchema);
