import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate?: Date;
  status: 'Pending' | 'Completed';
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema: Schema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      required: true,
      default: 'Medium',
    },
    dueDate: { type: Date },
    status: {
      type: String,
      enum: ['Pending', 'Completed'],
      required: true,
      default: 'Pending',
    },
  },
  { timestamps: true }
);

export default mongoose.model<ITask>('Task', TaskSchema);
