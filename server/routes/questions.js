const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// GET all questions (latest first)
router.get('/', async (req, res) => {
  try {
    const questions = await Question.find().sort({ createdAt: -1 });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST create a new question
router.post('/', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }
    const question = new Question({ title: title.trim() });
    await question.save();
    res.status(201).json(question);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST add a comment to a question
router.post('/:id/comment', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || text.trim() === '') {
      return res.status(400).json({ message: 'Comment text is required' });
    }
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ message: 'Question not found' });

    question.comments.push({ text: text.trim() });
    await question.save();
    res.json(question);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE a question
router.delete('/:id', async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) return res.status(404).json({ message: 'Question not found' });
    res.json({ message: 'Question deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE a comment from a question
router.delete('/:id/comment/:commentId', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ message: 'Question not found' });

    question.comments = question.comments.filter(
      (c) => c._id.toString() !== req.params.commentId
    );
    await question.save();
    res.json(question);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

