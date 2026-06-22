'use client';

import { motion } from 'framer-motion';
import { ClipboardList, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  onAddTask: () => void;
}

export function EmptyState({ onAddTask }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
        className="relative mb-6"
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
          <ClipboardList className="h-12 w-12 text-primary/60" />
        </div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
          className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary/30"
        />
      </motion.div>

      <h3 className="text-xl font-semibold mb-2">No Tasks Found</h3>
      <p className="text-muted-foreground text-sm text-center max-w-sm mb-6">
        Create your first task to get started. Stay organized and boost your productivity.
      </p>
      <Button
        onClick={onAddTask}
        className="group bg-primary hover:bg-primary/90 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        <Plus className="mr-2 h-4 w-4 transition-transform group-hover:rotate-90 duration-300" />
        Add Task
      </Button>
    </motion.div>
  );
}
