import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/Question.js';
import QuizConfig from './models/QuizConfig.js';

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('❌ Error: MONGODB_URI is not defined in environment variables');
    console.error('Please create a .env file in the backend directory with MONGODB_URI');
    process.exit(1);
}

const quizQuestions = [
    {
        id: 1,
        question: "What does the 'M' in MERN stack stand for?",
        options: ["MySQL", "MongoDB", "MariaDB", "Microsoft SQL"],
        correctAnswer: 1,
        explanation: "MERN stands for MongoDB, Express.js, React, and Node.js. MongoDB is a NoSQL database used for storing data in JSON-like documents."
    },
    {
        id: 2,
        question: "Which hook is used to manage state in React functional components?",
        options: ["useEffect", "useState", "useContext", "useReducer"],
        correctAnswer: 1,
        explanation: "useState is the primary hook for managing state in React functional components. It returns a state variable and a function to update it."
    },
    {
        id: 3,
        question: "What is Express.js primarily used for in the MERN stack?",
        options: ["Database management", "Frontend rendering", "Server-side routing and middleware", "State management"],
        correctAnswer: 2,
        explanation: "Express.js is a minimal and flexible Node.js web application framework that provides robust features for building web and mobile applications, particularly for handling HTTP requests and routing."
    },
    {
        id: 4,
        question: "Which method is used to fetch data from an API in modern JavaScript?",
        options: ["ajax()", "fetch()", "get()", "retrieve()"],
        correctAnswer: 1,
        explanation: "The fetch() API is the modern standard for making HTTP requests in JavaScript. It returns a Promise and is built into modern browsers."
    },
    {
        id: 5,
        question: "What is the Virtual DOM in React?",
        options: [
            "A physical representation of the DOM",
            "A lightweight copy of the actual DOM kept in memory",
            "A database for storing DOM elements",
            "A CSS framework for styling"
        ],
        correctAnswer: 1,
        explanation: "The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React uses it to optimize rendering by comparing changes and updating only what's necessary in the real DOM."
    },
    {
        id: 6,
        question: "Which Node.js package is commonly used to handle CORS in Express applications?",
        options: ["cors", "body-parser", "helmet", "morgan"],
        correctAnswer: 0,
        explanation: "The 'cors' package is specifically designed to enable Cross-Origin Resource Sharing (CORS) in Express applications, allowing your API to be accessed from different domains."
    },
    {
        id: 7,
        question: "What is the purpose of the useEffect hook in React?",
        options: [
            "To manage component state",
            "To perform side effects in functional components",
            "To create context",
            "To handle routing"
        ],
        correctAnswer: 1,
        explanation: "useEffect is used to perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It runs after render and can clean up when the component unmounts."
    },
    {
        id: 8,
        question: "In MongoDB, what is a collection?",
        options: [
            "A single document",
            "A group of databases",
            "A group of documents",
            "A query result"
        ],
        correctAnswer: 2,
        explanation: "In MongoDB, a collection is a group of documents. It's equivalent to a table in relational databases, but with a flexible schema where documents can have different fields."
    },
    {
        id: 9,
        question: "What does the 'N' in MERN stack stand for?",
        options: [
            "Next.js",
            "Node.js",
            "Nginx",
            "NPM"
        ],
        correctAnswer: 1,
        explanation: "MERN stands for MongoDB, Express.js, React, and Node.js. Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine, allowing JavaScript to run on the server-side."
    },
    {
        id: 10,
        question: "Which React feature allows you to pass data from parent to child components?",
        options: [
            "State",
            "Props",
            "Context",
            "Hooks"
        ],
        correctAnswer: 1,
        explanation: "Props (short for properties) are used to pass data from parent components to child components in React. They are read-only and help create reusable and composable components."
    }
];

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...');
        console.log('📡 Connecting to MongoDB...');

        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing questions
        console.log('🗑️  Clearing existing questions...');
        await Question.deleteMany({});
        console.log('✅ Existing questions cleared');

        // Insert new questions
        console.log('📝 Inserting quiz questions...');
        const insertedQuestions = await Question.insertMany(quizQuestions);
        console.log(`✅ Successfully inserted ${insertedQuestions.length} questions`);

        // Display summary
        console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('📊 Database Seeding Summary:');
        console.log(`   Total Questions: ${insertedQuestions.length}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        // List all questions
        insertedQuestions.forEach((q, index) => {
            console.log(`${index + 1}. ${q.question.substring(0, 60)}...`);
        });

        // Seed quiz configuration
        console.log('\n📋 Seeding quiz configuration...');
        let config = await QuizConfig.findOne();
        if (!config) {
            config = await QuizConfig.create({});
            console.log('✅ Quiz configuration created');
        } else {
            console.log('✅ Quiz configuration already exists');
        }

        console.log('\n✨ Database seeding completed successfully!');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

// Run the seed function
seedDatabase();

