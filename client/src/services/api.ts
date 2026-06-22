import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API Types
export type Priority = 'High' | 'Medium' | 'Low';
export type Status = 'Pending' | 'Completed';

export interface Task {
  _id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate?: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface TaskResponse {
  success: boolean;
  data: Task;
}

export interface TasksResponse {
  success: boolean;
  data: Task[];
}

export const fetchTasks = async (): Promise<Task[]> => {
  const { data } = await api.get<TasksResponse>('/tasks');
  return data.data;
};

export const fetchTask = async (id: string): Promise<Task> => {
  const { data } = await api.get<TaskResponse>(`/tasks/${id}`);
  return data.data;
};

export const createTask = async (task: Partial<Task>): Promise<Task> => {
  const { data } = await api.post<TaskResponse>('/tasks', task);
  return data.data;
};

export const updateTask = async (id: string, task: Partial<Task>): Promise<Task> => {
  const { data } = await api.put<TaskResponse>(`/tasks/${id}`, task);
  return data.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};

export const completeTask = async (id: string): Promise<Task> => {
  const { data } = await api.patch<TaskResponse>(`/tasks/${id}/complete`);
  return data.data;
};
