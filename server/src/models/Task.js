
import mongoose from 'mongoose';
const taskSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  title:{type:String, required:true},
  description:{type:String, default:''},
  priority:{type:String, enum:['low','medium','high'], default:'medium'},
  dueDate:{type:Date},
  completed:{type:Boolean, default:false},
  reminderAt:{type:Date},
}, {timestamps:true});
export default mongoose.models.Task || mongoose.model('Task', taskSchema);
