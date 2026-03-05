import { memo } from 'react';

import type { Task } from '../model/types';
import styles from './TaskCard.module.css';

interface ITaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
}

export const TaskCard = memo(({ task, onDelete }: ITaskCardProps) => {
  const { id, title, completed } = task;

  return (
    <div className={styles.card}>
      <div>
        <p className={styles.title}>{title}</p>
        <p>{completed ? 'завершено' : 'не завершено'}</p>
      </div>
      <button className={styles.deleteButton} type="button" onClick={() => onDelete(id)}>
        Удалить
      </button>
    </div>
  );
});
