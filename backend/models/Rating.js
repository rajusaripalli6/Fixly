const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  ratedUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rater: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: {
    type: String
  }
}, {
  timestamps: true
});

// Update user's average rating
ratingSchema.post('save', async function() {
  const Rating = mongoose.model('Rating');
  const User = mongoose.model('User');
  
  const ratings = await Rating.find({ ratedUser: this.ratedUser });
  const avgRating = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;
  
  await User.findByIdAndUpdate(
    this.ratedUser,
    { 'stats.averageRating': avgRating.toFixed(1) }
  );
});

module.exports = mongoose.model('Rating', ratingSchema);
