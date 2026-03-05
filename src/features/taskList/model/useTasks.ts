import { useState } from 'react';

import type { Task } from 'entities/task';

import type { Filter } from './types';

const tasksMock: Task[] = [
  { id: '1', title: 'Задача 1', completed: false },
  { id: '2', title: 'Задача 2', completed: false },
  { id: '3', title: 'Задача 3', completed: false },
  { id: '4', title: 'Задача 4', completed: true },
  { id: '5', title: 'Задача 5', completed: false },
  { id: '6', title: 'Задача 6', completed: true },
  { id: '7', title: 'Задача 7', completed: true },
  { id: '8', title: 'Задача 8', completed: true },
  { id: '9', title: 'Задача 9', completed: false },
  { id: '10', title: 'Задача 10', completed: false },
];

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(tasksMock);
  const [filter, setFilter] = useState<Filter>('all');

  const removeTask = (deletedId: string) => {
    setTasks(tasks.filter(({ id }) => id !== deletedId));
  };

  const filteredTask = () => {
    switch (filter) {
      case 'completed':
        return tasks.filter(({ completed }) => completed);

      case 'incomplete':
        return tasks.filter(({ completed }) => !completed);

      default:
        return tasks;
    }
  };

  return { tasks: filteredTask(), filter, setFilter, removeTask };
};
