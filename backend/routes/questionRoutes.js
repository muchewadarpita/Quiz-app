import express from 'express';
import Question from '../models/Question.js';

const router = express.Router();

// GET /api/questions - Get all quiz questions
router.get('/', async (req, res) => {
  try {
    const questions = await Question.find().sort({ id: 1 }).select('-__v');
    
    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No questions found. Please seed the database first.'
      });
    }

    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions
    });
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching questions',
      error: error.message
    });
  }
});

// GET /api/questions/:id - Get a specific question
router.get('/:id', async (req, res) => {
  try {
    const question = await Question.findOne({ id: parseInt(req.params.id) }).select('-__v');
    
    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.status(200).json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Error fetching question:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching question',
      error: error.message
    });
  }
});

export default router;

