import { Request, Response, NextFunction } from 'express';
import Task from '../models/Task';
import { createTaskSchema, updateTaskSchema } from '../validations/taskValidation';

export const getTasks = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const validatedData = createTaskSchema.parse(req.body);
    const task = await Task.create(validatedData);
    return res.status(201).json({ success: true, data: task });
  } catch (error: any) {
    if (error.name === 'ZodError') {
       return res.status(400).json({ success: false, message: 'Validation failed', errors: error.errors });
    }
    next(error);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const validatedData = updateTaskSchema.parse(req.body);
    const task = await Task.findByIdAndUpdate(req.params.id, validatedData, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    return res.status(200).json({ success: true, data: task });
  } catch (error: any) {
    if (error.name === 'ZodError') {
       return res.status(400).json({ success: false, message: 'Validation failed', errors: error.errors });
    }
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    return res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

export const completeTask = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    if (!task.dueDate) {
      return res.status(400).json({ success: false, message: 'Task cannot be completed because due date is missing.' });
    }
    
    if (task.description.length < 20) {
      return res.status(400).json({ success: false, message: 'Task cannot be completed because description must contain at least 20 characters.' });
    }

    task.status = 'Completed';
    await task.save();

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};
