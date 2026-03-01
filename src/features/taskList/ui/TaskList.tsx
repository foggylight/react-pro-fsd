import { TaskCard, type Task } from 'entities/task';

import styles from './TaskList.module.css';

interface ITaskListProps {
  tasks: Task[];
  action: (id: string) => void;
}

export const TaskList = ({ tasks, action }: ITaskListProps) => {
  return (
    <div className={styles.tasksContainer}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onDelete={action} />
      ))}
    </div>
  );
};
