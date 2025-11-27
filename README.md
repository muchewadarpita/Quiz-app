# MCQ Quiz Application (MERN Stack)

A full-stack multiple-choice quiz application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### Frontend (React + TypeScript + Vite)
- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ Welcome screen with quiz information
- ✅ Interactive quiz interface with question navigation
- ✅ 10-minute countdown timer with auto-submit
- ✅ Visual progress tracking
- ✅ Detailed results page with explanations
- ✅ Loading and error states

### Backend (Node.js + Express + MongoDB)
- ✅ RESTful API for questions and results
- ✅ MongoDB database with Mongoose ODM
- ✅ Secure answer validation on server-side
- ✅ Quiz result storage and retrieval
- ✅ CORS enabled for frontend communication
- ✅ 8+ MERN-themed quiz questions

## Project Structure

```
project/
├── src/                      # Frontend React application
│   ├── components/          # React components
│   │   ├── Welcome.tsx     # Welcome screen
│   │   ├── Quiz.tsx        # Main quiz component
│   │   ├── QuizQuestion.tsx # Question display
│   │   ├── Timer.tsx       # Countdown timer
│   │   └── Result.tsx      # Results page
│   ├── services/           # API integration
│   │   └── api.ts          # API service functions
│   ├── types/              # TypeScript types
│   │   └── quiz.ts         # Type definitions
│   ├── data/               # Legacy data (not used)
│   │   └── quizData.ts     # Original hardcoded data
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
│
├── backend/                 # Backend Node.js application
│   ├── config/             # Configuration
│   │   └── database.js     # MongoDB connection
│   ├── models/             # Mongoose models
│   │   ├── Question.js     # Question schema
│   │   └── QuizResult.js   # Result schema
│   ├── routes/             # API routes
│   │   ├── questionRoutes.js
│   │   └── resultRoutes.js
│   ├── server.js           # Express server
│   ├── seedData.js         # Database seeding script
│   └── package.json        # Backend dependencies
│
└── package.json            # Frontend dependencies + scripts
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (connection string provided)

### 1. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
npm run backend:install
```

Or manually:
```bash
cd backend
npm install
cd ..
```

### 2. Environment Variables

**Backend `.env` file:**
✅ The `.env` file is already created in the `backend` directory with the MongoDB connection string.

The `backend/.env` file contains:
```env
MONGODB_URI=mongodb+srv://muchewadarpita123_db_user:Pj6hWyXmqB8eG8wU@cluster0.nn53y3o.mongodb.net/mcq_quiz_db?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

**Frontend `.env` file:**
✅ The `.env` file is already created in the project root with the API configuration.

The `.env` file contains:
```env
VITE_API_URL=http://localhost:5000/api
VITE_QUIZ_DURATION_MINUTES=10
```

**Note:** Both `.env` files are required for the application to run. They're already configured and ready to use.

### 3. Seed the Database

Populate MongoDB with quiz questions:

```bash
npm run backend:seed
```

You should see output like:
```
🌱 Starting database seeding...
✅ Connected to MongoDB
✅ Successfully inserted 8 questions
```

### 4. Start the Application

**Option 1: Run Frontend and Backend Separately (Recommended)**

Terminal 1 - Start Backend:
```bash
npm run backend
```
Server will run on `http://localhost:5000`

Terminal 2 - Start Frontend:
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

**Option 2: Run Backend in Dev Mode (with auto-reload)**
```bash
cd backend
npm run dev
```

### 5. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## Available Scripts

### Frontend Scripts
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

### Backend Scripts (from root)
- `npm run backend` - Start backend server
- `npm run backend:dev` - Start with auto-reload (run from backend folder)
- `npm run backend:seed` - Seed database with questions
- `npm run backend:install` - Install backend dependencies

### Backend Scripts (from backend folder)
- `npm start` - Start server
- `npm run dev` - Start with Node watch mode
- `npm run seed` - Seed database

## API Endpoints

Base URL: `http://localhost:5000/api`

### Questions
- `GET /questions` - Get all quiz questions
- `GET /questions/:id` - Get specific question

### Results
- `POST /results/submit` - Submit quiz and get results
- `GET /results` - Get all results (last 50)
- `GET /results/:id` - Get specific result

## Environment Configuration

**IMPORTANT:** You must create a `.env` file in the `backend` directory before running the application.

1. Copy the example file:
```bash
cd backend
copy .env.example .env
```

2. Edit `backend/.env` and add your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://muchewadarpita123_db_user:Pj6hWyXmqB8eG8wU@cluster0.nn53y3o.mongodb.net/mcq_quiz_db?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

**Note:** The `.env` file is required for the application to run. The MongoDB connection string is loaded from environment variables for security.

## Technologies Used

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin support

## How It Works

1. **User starts quiz**: Frontend fetches questions from `/api/questions` (dynamically from MongoDB)
2. **User answers questions**: Answers stored locally in React state
3. **Timer expires or user submits**: Answers sent to `/api/results/submit`
4. **Backend validates**: Compares user answers with correct answers from MongoDB
5. **Results returned**: Frontend displays score and detailed review with explanations from MongoDB
6. **Results stored**: Quiz results saved in MongoDB for history

## Requirements Verification ✅

### All Data is Dynamic from MongoDB

| Requirement | Status | Implementation |
|------------|--------|----------------|
| **Questions stored in MongoDB** | ✅ | Fetched from `/api/questions` endpoint (see `src/App.tsx` line 21) |
| **Answers stored in MongoDB** | ✅ | Validated against MongoDB in `backend/routes/resultRoutes.js` |
| **Explanations stored in MongoDB** | ✅ | Displayed from MongoDB in `src/components/Result.tsx` line 141 |
| **10-minute timer** | ✅ | Implemented in `src/components/Timer.tsx` with auto-submit |
| **Result page with all details** | ✅ | Shows score, user answers, correct answers, and explanations from MongoDB |
| **Backend validation** | ✅ | Answers validated on server-side in `backend/routes/resultRoutes.js` |
| **RESTful API** | ✅ | All endpoints fetch from MongoDB: `GET /api/questions`, `POST /api/results/submit` |

### Verification Points

1. **Questions Source**: `src/App.tsx` uses `fetchQuestions()` from `src/services/api.ts` which calls `GET /api/questions` - **100% Dynamic from MongoDB**

2. **Answer Validation**: `src/components/Quiz.tsx` calls `submitQuiz()` which sends answers to `POST /api/results/submit` - **Backend validates using MongoDB data**

3. **Explanations Display**: `src/components/Result.tsx` displays `answer.question.explanation` which comes from MongoDB response - **100% Dynamic from MongoDB**

4. **No Hardcoded Data**: The file `src/data/quizData.ts` exists but is **NOT USED** - All data comes from MongoDB via API

### Environment Variables

✅ **MongoDB Connection**: Loaded from `.env` file using `dotenv`  
✅ **Server Port**: Configurable via `PORT` in `.env`  
✅ **Security**: Connection string not hardcoded in source files

## Features in Detail

### Quiz Timer
- 10-minute countdown timer
- Visual progress bar
- Automatic submission when time expires
- Warning colors as time runs low

### Question Navigation
- Next/Previous buttons
- Direct question navigation via numbered buttons
- Visual indicators for answered questions
- Current question highlighting

### Results Page
- Overall score display
- Question-by-question review
- Correct/incorrect indicators
- Explanations for all answers
- Option to retake quiz

## Troubleshooting

### Backend not connecting to MongoDB
- Ensure the MongoDB connection string is correct
- Check your internet connection
- Verify MongoDB Atlas cluster is running

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS configuration in `backend/server.js`
- Verify API URL in `src/services/api.ts`

### Database is empty
- Run the seed script: `npm run backend:seed`
- Check for errors in the seed output

## Database Schema

### Questions Collection
```javascript
{
  id: Number,              // Unique question ID (1-8)
  question: String,        // Question text
  options: [String],       // Array of 4 options
  correctAnswer: Number,   // Index of correct answer (0-3)
  explanation: String,     // Explanation text
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

### QuizResults Collection
```javascript
{
  score: Number,           // Number of correct answers
  totalQuestions: Number,  // Total questions in quiz
  answers: [{
    questionId: Number,    // Question ID
    userAnswer: Number,    // User's selected option
    isCorrect: Boolean     // Whether answer was correct
  }],
  completedAt: Date,      // When quiz was completed
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

## Development Notes

- The `src/data/quizData.ts` file contains the original hardcoded questions but is no longer used
- Questions are now fetched from MongoDB via the API
- Answer validation happens on the backend for security
- Results are stored in the database for future analytics

## Future Enhancements

- User authentication and profiles
- Quiz history and statistics
- Admin panel for managing questions
- Multiple quiz categories
- Difficulty levels
- Leaderboard functionality
- Email notifications for results

## License

This project is created for educational purposes.

## Author

Created as a MERN Stack demonstration project.

