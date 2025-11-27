import express from 'express';
import QuizResult from '../models/QuizResult.js';
import Question from '../models/Question.js';

const router = express.Router();

// POST /api/results/submit - Submit quiz and get results
router.post('/submit', async (req, res) => {
  try {
    const { answers } = req.body; // answers is an array of { questionId, selectedOption }

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request. Answers array is required.'
      });
    }

    console.log('📝 Quiz submission received:', {
      totalAnswers: answers.length,
      answeredCount: answers.filter(a => a.selectedOption !== null && a.selectedOption !== undefined).length,
      unansweredCount: answers.filter(a => a.selectedOption === null || a.selectedOption === undefined).length
    });

    // Fetch all questions from database
    const questions = await Question.find().select('-__v').sort({ id: 1 });

    // Calculate results - process ALL questions
    let score = 0;
    const detailedResults = [];
    const answeredQuestionIds = new Set();

    // Process answered questions
    for (const userAnswer of answers) {
      const question = questions.find(q => q.id === userAnswer.questionId);
      
      if (question && userAnswer.selectedOption !== null && userAnswer.selectedOption !== undefined) {
        answeredQuestionIds.add(question.id);
        const isCorrect = question.correctAnswer === userAnswer.selectedOption;
        if (isCorrect) {
          score++;
        }

        detailedResults.push({
          questionId: question.id,
          userAnswer: userAnswer.selectedOption,
          isCorrect: isCorrect,
          isAttempted: true
        });
      }
    }

    // Add unanswered questions
    for (const question of questions) {
      if (!answeredQuestionIds.has(question.id)) {
        detailedResults.push({
          questionId: question.id,
          userAnswer: null,
          isCorrect: null,
          isAttempted: false
        });
      }
    }

    // Sort results by question ID to maintain order
    detailedResults.sort((a, b) => a.questionId - b.questionId);

    console.log('📊 Quiz results calculated:', {
      totalQuestions: questions.length,
      answered: answeredQuestionIds.size,
      unanswered: questions.length - answeredQuestionIds.size,
      score: score,
      percentage: ((score / answeredQuestionIds.size) * 100).toFixed(1) + '%'
    });

    // Save result to database
    const quizResult = new QuizResult({
      score: score,
      totalQuestions: questions.length,
      answers: detailedResults
    });

    await quizResult.save();

    // Prepare detailed response with full question data
    const responseData = {
      score: score,
      totalQuestions: questions.length,
      answers: detailedResults.map(result => {
        const question = questions.find(q => q.id === result.questionId);
        return {
          question: {
            id: question.id,
            question: question.question,
            options: question.options,
            correctAnswer: question.correctAnswer,
            explanation: question.explanation
          },
          userAnswer: result.userAnswer,
          isCorrect: result.isCorrect,
          isAttempted: result.isAttempted
        };
      })
    };

    res.status(200).json({
      success: true,
      data: responseData,
      resultId: quizResult._id
    });

  } catch (error) {
    console.error('❌ Error submitting quiz:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing quiz submission',
      error: error.message
    });
  }
});

// GET /api/results - Get all quiz results (optional - for admin/history)
router.get('/', async (req, res) => {
  try {
    const results = await QuizResult.find()
      .sort({ completedAt: -1 })
      .limit(50)
      .select('-__v');

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching results',
      error: error.message
    });
  }
});

// GET /api/results/:id - Get a specific result
router.get('/:id', async (req, res) => {
  try {
    const result = await QuizResult.findById(req.params.id).select('-__v');
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Result not found'
      });
    }

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error fetching result:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching result',
      error: error.message
    });
  }
});

export default router;

