import mongoose from 'mongoose';

const quizConfigSchema = new mongoose.Schema({
    quizTitle: {
        type: String,
        required: true,
        default: 'Quiz App'
    },
    quizSubtitle: {
        type: String,
        required: true,
        default: 'Test your knowledge of MongoDB, Express, React, and Node.js'
    },
    durationMinutes: {
        type: Number,
        required: true,
        default: 10,
        min: 1
    },
    welcomePage: {
        title: {
            type: String,
            required: true,
            default: 'Quiz App'
        },
        subtitle: {
            type: String,
            required: true,
            default: 'Test your knowledge of MongoDB, Express, React, and Node.js'
        },
        totalQuestionsLabel: {
            type: String,
            required: true,
            default: 'Total Questions'
        },
        totalQuestionsDescription: {
            type: String,
            required: true,
            default: 'questions to answer'
        },
        timeLimitLabel: {
            type: String,
            required: true,
            default: 'Time Limit'
        },
        timeLimitDescription: {
            type: String,
            required: true,
            default: 'minutes to complete'
        },
        instructionsTitle: {
            type: String,
            required: true,
            default: 'Instructions:'
        },
        instructions: {
            type: [String],
            required: true,
            default: [
                'Read each question carefully before selecting an answer',
                'You can navigate between questions using the navigation buttons',
                'The timer will start as soon as you begin the quiz',
                'The quiz will auto-submit when time runs out',
                'You must answer all questions before submitting'
            ]
        },
        startButtonText: {
            type: String,
            required: true,
            default: 'Start Quiz'
        }
    },
    quizPage: {
        title: {
            type: String,
            required: true,
            default: 'Quiz App'
        },
        questionsAnsweredText: {
            type: String,
            required: true,
            default: 'questions answered'
        },
        previousButtonText: {
            type: String,
            required: true,
            default: 'Previous'
        },
        nextButtonText: {
            type: String,
            required: true,
            default: 'Next'
        },
        submitButtonText: {
            type: String,
            required: true,
            default: 'Submit Quiz'
        },
        submittingButtonText: {
            type: String,
            required: true,
            default: 'Submitting...'
        },
        answerAllMessage: {
            type: String,
            required: true,
            default: 'Please answer all questions before submitting'
        }
    },
    resultPage: {
        outstandingMessage: {
            type: String,
            required: true,
            default: 'Outstanding!'
        },
        greatJobMessage: {
            type: String,
            required: true,
            default: 'Great Job!'
        },
        goodEffortMessage: {
            type: String,
            required: true,
            default: 'Good Effort!'
        },
        keepLearningMessage: {
            type: String,
            required: true,
            default: 'Keep Learning!'
        },
        completedMessage: {
            type: String,
            required: true,
            default: 'Your quiz has been completed'
        },
        correctAnswersLabel: {
            type: String,
            required: true,
            default: 'Correct Answers'
        },
        scoreLabel: {
            type: String,
            required: true,
            default: 'Score'
        },
        totalQuestionsLabel: {
            type: String,
            required: true,
            default: 'Total Questions'
        },
        detailedReviewTitle: {
            type: String,
            required: true,
            default: 'Detailed Review'
        },
        correctLabel: {
            type: String,
            required: true,
            default: 'Correct'
        },
        wrongLabel: {
            type: String,
            required: true,
            default: 'Wrong'
        },
        correctAnswerLabel: {
            type: String,
            required: true,
            default: '✓ Correct Answer'
        },
        yourAnswerLabel: {
            type: String,
            required: true,
            default: 'Your Answer'
        },
        explanationLabel: {
            type: String,
            required: true,
            default: 'Explanation:'
        },
        retakeButtonText: {
            type: String,
            required: true,
            default: 'Retake Quiz'
        }
    },
    loadingPage: {
        loadingText: {
            type: String,
            required: true,
            default: 'Loading quiz questions...'
        }
    },
    errorPage: {
        errorTitle: {
            type: String,
            required: true,
            default: 'Error Loading Quiz'
        },
        tryAgainButtonText: {
            type: String,
            required: true,
            default: 'Try Again'
        },
        serverCheckMessage: {
            type: String,
            required: true,
            default: 'Make sure the backend server is running on port 5000'
        }
    }
}, {
    timestamps: true
});

// Ensure only one config document exists
quizConfigSchema.statics.getConfig = async function () {
    let config = await this.findOne();
    if (!config) {
        config = await this.create({});
    }
    return config;
};

const QuizConfig = mongoose.model('QuizConfig', quizConfigSchema);

export default QuizConfig;

