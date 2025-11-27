import express from 'express';
import QuizConfig from '../models/QuizConfig.js';

const router = express.Router();

// GET /api/config - Get quiz configuration
router.get('/', async (req, res) => {
  try {
    const config = await QuizConfig.getConfig();
    
    res.status(200).json({
      success: true,
      data: config
    });
  } catch (error) {
    console.error('Error fetching quiz config:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching quiz configuration',
      error: error.message
    });
  }
});

// PUT /api/config - Update quiz configuration (optional - for admin)
router.put('/', async (req, res) => {
  try {
    let config = await QuizConfig.findOne();
    
    if (!config) {
      config = new QuizConfig(req.body);
      await config.save();
    } else {
      Object.assign(config, req.body);
      await config.save();
    }

    res.status(200).json({
      success: true,
      message: 'Quiz configuration updated successfully',
      data: config
    });
  } catch (error) {
    console.error('Error updating quiz config:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating quiz configuration',
      error: error.message
    });
  }
});

export default router;

