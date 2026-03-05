import { memo } from 'react';

import { TaskCard, type Task } from 'entities/task';

import styles from './TaskList.module.css';

interface ITaskListProps {
  tasks: Task[];
  action: (id: string) => void;
}

/**
 * Мемоизация здесь добавлена для случая, когда список задач пустой
 * или результат фильтрации совпадает с полным списком,
 * подробнее об этом кейсе написала в README.
 */
export const TaskList = memo(({ tasks, action }: ITaskListProps) => {
  return (
    <div className={styles.tasksContainer}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onDelete={action} />
      ))}
    </div>
  );
});
