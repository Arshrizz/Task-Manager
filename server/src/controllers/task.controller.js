
import Task from '../models/Task.js';
export async function listTasks(req,res){ const tasks = await Task.find({ user: req.user._id }).sort('-createdAt'); res.json(tasks); }
export async function createTask(req,res){ const {title,description,priority,dueDate,reminderAt} = req.body; if(!title) return res.status(400).json({message:'Title required'}); const t = await Task.create({ user:req.user._id, title, description, priority, dueDate: dueDate? new Date(dueDate): undefined, reminderAt: reminderAt? new Date(reminderAt): undefined }); res.status(201).json(t); }
export async function updateTask(req,res){ const updates = req.body; const task = await Task.findOneAndUpdate({ _id:req.params.id, user:req.user._id }, updates, { new:true }); if(!task) return res.status(404).json({message:'Not found'}); res.json(task); }
export async function deleteTask(req,res){ const r = await Task.deleteOne({ _id:req.params.id, user:req.user._id }); if(r.deletedCount===0) return res.status(404).json({message:'Not found'}); res.json({ok:true}); }
