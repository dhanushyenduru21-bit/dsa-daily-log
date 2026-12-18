const mongoose = require('mongoose');

const ProblemSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  link: {
    type: String
  },
  topic: {
    type: String,
    enum: ['Arrays', 'Strings', 'Linked List', 'Stack/Queue', 'Trees', 'Graphs', 'Dynamic Programming', 'Greedy', 'Binary Search', 'Hashing', 'Math', 'Other'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true
  },
  status: {
    type: String,
    enum: ['Solved', 'Attempted', 'Revisit'],
    default: 'Solved'
  },
  timeSpent: {
    type: Number,
    min: 0
  },
  notes: {
    type: String,
    maxlength: 1000
  },
  solvedOn: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Problem', ProblemSchema);