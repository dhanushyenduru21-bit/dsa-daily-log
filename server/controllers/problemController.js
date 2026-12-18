const Problem = require('../models/Problem');

// GET /api/problems - List all problems for logged-in user
exports.list = async (req, res) => {
  try {
    const problems = await Problem.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(problems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/problems/:id - Get single problem
exports.getOne = async (req, res) => {
  try {
    const problem = await Problem.findOne({ _id: req.params.id, user: req.userId });
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.json(problem);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/problems - Create new problem
exports.create = async (req, res) => {
  try {
    const { title, link, topic, difficulty, status, timeSpent, notes, solvedOn } = req.body;
    
    if (!title || !topic || !difficulty) {
      return res.status(400).json({ message: 'title, topic, and difficulty are required' });
    }
    
    const problem = new Problem({
      user: req.userId,
      title: title.trim(),
      link,
      topic,
      difficulty,
      status,
      timeSpent,
      notes,
      solvedOn: solvedOn || Date.now()
    });
    
    await problem.save();
    res.status(201).json(problem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/problems/:id - Update problem
exports.update = async (req, res) => {
  try {
    const { title, link, topic, difficulty, status, timeSpent, notes, solvedOn } = req.body;
    
    const problem = await Problem.findOne({ _id: req.params.id, user: req.userId });
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }
    
    if (title !== undefined) problem.title = title.trim();
    if (link !== undefined) problem.link = link;
    if (topic !== undefined) problem.topic = topic;
    if (difficulty !== undefined) problem.difficulty = difficulty;
    if (status !== undefined) problem.status = status;
    if (timeSpent !== undefined) problem.timeSpent = timeSpent;
    if (notes !== undefined) problem.notes = notes;
    if (solvedOn !== undefined) problem.solvedOn = solvedOn;
    
    await problem.save();
    res.json(problem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/problems/:id - Delete problem
exports.delete = async (req, res) => {
  try {
    const problem = await Problem.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.json({ message: 'Problem deleted' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};