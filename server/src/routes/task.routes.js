
import express from 'express';
import { listTasks, createTask, updateTask, deleteTask } from '../controllers/task.controller.js';
import auth from '../middleware/auth.js';
const router = express.Router();
router.get('/', auth, listTasks);
router.post('/', auth, createTask);
router.put('/:id', auth, updateTask);
router.delete('/:id', auth, deleteTask);
export default router;
