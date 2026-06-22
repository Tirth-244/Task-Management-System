import express, { Application } from 'express';
import cors from 'cors';
import taskRoutes from './routes/tasks';
import { errorHandler } from './middleware/errorHandler';

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Error Handling
app.use(errorHandler);

export default app;
