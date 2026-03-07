import { useCallback, useEffect, useMemo, useState } from 'react';

import { useGetTasksQuery, type Task } from 'entities/task';

import type { Filter } from './types';

export const useTasks = () => {
  const { data: remoteTasks = [], isLoading } = useGetTasksQuery();

  const [tasks, setTasks] = useState<Task[]>(remoteTasks);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    // не использую проверку tasks.length === 0, так как после
    // удаления всех задач в стейт снова запишутся remoteTasks
    if (remoteTasks.length > 0 && !isLoading) {
      setTasks(remoteTasks);
    }
  }, [isLoading, remoteTasks]);

  const removeTask = useCallback((deletedId: string) => {
    setTasks((prev) => prev.filter(({ id }) => id !== deletedId));
  }, []);

  const filteredTask = useMemo(() => {
    if (tasks.length === 0) {
      return tasks;
    }

    switch (filter) {
      case 'completed':
        return tasks.filter(({ completed }) => completed);

      case 'incomplete':
        return tasks.filter(({ completed }) => !completed);

      default:
        return tasks;
    }
  }, [tasks, filter]);

  return { tasks: filteredTask, filter, setFilter, removeTask };
};
