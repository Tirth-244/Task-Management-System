'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface DashboardHeaderProps {
  onAddTask: () => void;
}

export function DashboardHeader({ onAddTask }: DashboardHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Task Management Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground text-sm sm:text-base">
          Manage your tasks efficiently
        </p>
      </div>
      <Button
        onClick={onAddTask}
        className="group h-10 px-5 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        <Plus className="mr-2 h-4 w-4 transition-transform group-hover:rotate-90 duration-300" />
        Add New Task
      </Button>
    </motion.div>
  );
}
