
import Note from '../models/Note.js';
export async function listNotes(req,res){ const notes = await Note.find({ user:req.user._id }).sort('-updatedAt'); res.json(notes); }
export async function createNote(req,res){ const {title,content} = req.body; if(!title) return res.status(400).json({message:'Title required'}); const n = await Note.create({ user:req.user._id, title, content }); res.status(201).json(n); }
export async function updateNote(req,res){ const updates=req.body; const note = await Note.findOneAndUpdate({ _id:req.params.id, user:req.user._id }, updates, { new:true }); if(!note) return res.status(404).json({message:'Not found'}); res.json(note); }
export async function deleteNote(req,res){ const r = await Note.deleteOne({ _id:req.params.id, user:req.user._id }); if(r.deletedCount===0) return res.status(404).json({message:'Not found'}); res.json({ok:true}); }
