'use client';

import { motion } from 'framer-motion';
import { format } from 'date-fns';
import {
  Calendar,
  Pencil,
  Trash2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Task } from '@/services/api';

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onComplete: (task: Task) => void;
}

const priorityConfig = {
  High: {
    color: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
    dot: 'bg-red-500',
    icon: AlertTriangle,
  },
  Medium: {
    color: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
    dot: 'bg-amber-500',
    icon: Clock,
  },
  Low: {
    color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    dot: 'bg-emerald-500',
    icon: ArrowRight,
  },
};

const statusConfig = {
  Pending: {
    color: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20',
    icon: Clock,
  },
  Completed: {
    color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    icon: CheckCircle2,
  },
};

export function TaskCard({ task, index, onEdit, onDelete, onComplete }: TaskCardProps) {
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];
  const isCompleted = task.status === 'Completed';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05, type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={`group relative overflow-hidden rounded-xl border border-border/60 bg-card p-5 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 ${
        isCompleted ? 'opacity-80' : ''
      }`}
    >
      {/* Priority indicator bar */}
      <div className={`absolute top-0 left-0 h-full w-1 ${priority.dot} rounded-l-xl`} />

      <div className="pl-3">
        {/* Header: badges */}
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <Badge variant="outline" className={`text-xs font-medium ${priority.color} border`}>
            <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${priority.dot} inline-block`} />
            {task.priority}
          </Badge>
          <Badge variant="outline" className={`text-xs font-medium ${status.color} border`}>
            <status.icon className="mr-1 h-3 w-3" />
            {task.status}
          </Badge>
        </div>

        {/* Title */}
        <h3
          className={`text-base font-semibold leading-snug mb-1.5 ${
            isCompleted ? 'line-through text-muted-foreground' : ''
          }`}
        >
          {task.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
          {task.description}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          {task.dueDate && (
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{format(new Date(task.dueDate), 'MMM dd, yyyy')}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            <span>{format(new Date(task.createdAt), 'MMM dd, yyyy')}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 pt-3 border-t border-border/50">
          {!isCompleted && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onComplete(task)}
              className="h-8 text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 hover:bg-emerald-500/10 cursor-pointer"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
              Complete
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
            className="h-8 text-xs text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
          >
            <Pencil className="mr-1.5 h-3.5 w-3.5" />
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(task)}
            className="h-8 text-xs text-red-500 hover:text-red-600 hover:bg-red-500/10 cursor-pointer ml-auto"
          >
            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
            Delete
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
