import express from 'express';
import cors from 'cors';
import userRoutes from './routes/route.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// Configure CORS options
const corsOptions = {
    origin: [],
    methods: 'GET'
};

// Middleware
app.use(cors());
app.use(express.json());

// Register routes
app.use('/api/users', userRoutes);

// 404 Not Found handler
app.use(notFoundHandler);

// Error handling middleware
app.use(errorHandler);

export default app;
