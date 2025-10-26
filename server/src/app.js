
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/task.routes.js';
import noteRoutes from './routes/note.routes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/notes', noteRoutes);

app.get('/', (req,res) => res.json({ok:true, message:'Task manager API'}));

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(()=> { console.log('✅ MongoDB connected'); app.listen(PORT, ()=> console.log(`Server running: http://localhost:${PORT}`)); })
  .catch(err => { console.error('MongoDB connection error:', err.message); process.exit(1); });
