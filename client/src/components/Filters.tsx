'use client';

import { motion } from 'framer-motion';
import { Filter, X, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface FilterState {
  priority: string;
  status: string;
  sortBy: string;
}

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClear: () => void;
}

export function Filters({ filters, onFilterChange, onClear }: FiltersProps) {
  const hasActiveFilters =
    filters.priority !== 'all' || filters.status !== 'all' || filters.sortBy !== 'newest';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground shrink-0">
        <Filter className="h-4 w-4" />
        <span className="hidden sm:inline">Filters</span>
      </div>

      <div className="flex flex-1 flex-wrap items-center gap-3 w-full">
        {/* Priority */}
        <Select
          value={filters.priority}
          onValueChange={(value) => value && onFilterChange({ ...filters, priority: value })}
        >
          <SelectTrigger className="w-full sm:w-[140px] h-9 text-sm bg-background/50 border-border/50 cursor-pointer">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="High">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                High
              </span>
            </SelectItem>
            <SelectItem value="Medium">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Medium
              </span>
            </SelectItem>
            <SelectItem value="Low">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Low
              </span>
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Status */}
        <Select
          value={filters.status}
          onValueChange={(value) => value && onFilterChange({ ...filters, status: value })}
        >
          <SelectTrigger className="w-full sm:w-[140px] h-9 text-sm bg-background/50 border-border/50 cursor-pointer">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select
          value={filters.sortBy}
          onValueChange={(value) => value && onFilterChange({ ...filters, sortBy: value })}
        >
          <SelectTrigger className="w-full sm:w-[140px] h-9 text-sm bg-background/50 border-border/50 cursor-pointer">
            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="h-3 w-3" />
              <SelectValue placeholder="Sort by" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
            <SelectItem value="dueDate">Due Date</SelectItem>
          </SelectContent>
        </Select>

        {/* Clear */}
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="h-9 text-sm text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="mr-1 h-3 w-3" />
              Clear
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
