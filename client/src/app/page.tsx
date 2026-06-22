'use client';

import { useState, useMemo, useCallback } from 'react';
import { Navbar } from '@/components/Navbar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { StatsCards } from '@/components/StatsCards';
import { StatsSkeleton } from '@/components/TaskSkeleton';
import { Filters, FilterState } from '@/components/Filters';
import { TaskGrid } from '@/components/TaskGrid';
import { TaskModal } from '@/components/TaskModal';
import { DeleteModal } from '@/components/DeleteModal';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask, useCompleteTask } from '@/hooks/useTasks';
import { Task } from '@/services/api';
import { Toaster } from '@/components/ui/sonner';

const defaultFilters: FilterState = {
  priority: 'all',
  status: 'all',
  sortBy: 'newest',
};

export default function DashboardPage() {
  const { data: tasks = [], isLoading } = useTasks();
  const createMutation = useCreateTask();
  const updateMutation = useUpdateTask();
  const deleteMutation = useDeleteTask();
  const completeMutation = useCompleteTask();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  // Modal states
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    // simple debounce using timeout
    const timeout = setTimeout(() => setDebouncedSearch(query), 300);
    return () => clearTimeout(timeout);
  }, []);

  // Filtered and sorted tasks
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Search filter
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }

    // Priority filter
    if (filters.priority !== 'all') {
      result = result.filter((t) => t.priority === filters.priority);
    }

    // Status filter
    if (filters.status !== 'all') {
      result = result.filter((t) => t.status === filters.status);
    }

    // Sorting
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'dueDate':
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        case 'newest':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return result;
  }, [tasks, debouncedSearch, filters]);

  // Handlers
  const handleAddTask = () => {
    setEditingTask(null);
    setTaskModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskModalOpen(true);
  };

  const handleDeleteTask = (task: Task) => {
    setDeletingTask(task);
    setDeleteModalOpen(true);
  };

  const handleCompleteTask = (task: Task) => {
    completeMutation.mutate(task._id);
  };

  const handleTaskSubmit = (data: { title: string; description: string; priority: 'High' | 'Medium' | 'Low'; dueDate: string }) => {
    if (editingTask) {
      updateMutation.mutate(
        { id: editingTask._id, task: data },
        { onSuccess: () => setTaskModalOpen(false) }
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => setTaskModalOpen(false),
      });
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingTask) {
      deleteMutation.mutate(deletingTask._id, {
        onSuccess: () => {
          setDeleteModalOpen(false);
          setDeletingTask(null);
        },
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar searchQuery={searchQuery} onSearchChange={handleSearchChange} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <DashboardHeader onAddTask={handleAddTask} />

        {isLoading ? <StatsSkeleton /> : <StatsCards tasks={tasks} />}

        <Filters
          filters={filters}
          onFilterChange={setFilters}
          onClear={() => setFilters(defaultFilters)}
        />

        <TaskGrid
          tasks={filteredTasks}
          isLoading={isLoading}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onComplete={handleCompleteTask}
          onAddTask={handleAddTask}
        />
      </main>

      {/* Modals */}
      <TaskModal
        task={editingTask}
        open={taskModalOpen}
        onOpenChange={setTaskModalOpen}
        onSubmit={handleTaskSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <DeleteModal
        task={deletingTask}
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={handleDeleteConfirm}
        isLoading={deleteMutation.isPending}
      />

      <Toaster richColors position="top-right" closeButton />
    </div>
  );
}
