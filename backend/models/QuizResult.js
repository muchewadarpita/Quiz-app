import mongoose from 'mongoose';

const quizResultSchema = new mongoose.Schema({
    score: {
        type: Number,
        required: true
    },
    totalQuestions: {
        type: Number,
        required: true
    },
    answers: [{
        questionId: {
            type: Number,
            required: true
        },
        userAnswer: {
            type: Number,
            required: false,
            default: null
        },
        isCorrect: {
            type: Boolean,
            required: false,
            default: null
        },
        isAttempted: {
            type: Boolean,
            required: true,
            default: false
        }
    }],
    completedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const QuizResult = mongoose.model('QuizResult', quizResultSchema);

export default QuizResult;

