import { TaskList, useTasks } from 'features/taskList';
import { FilterButton } from 'shared/ui';

import styles from './TaskWidget.module.css';

export const TaskWidget = () => {
  const { tasks, removeTask, filter, setFilter } = useTasks();

  return (
    <>
      <div className={styles.buttonsWrapper}>
        <FilterButton
          text="все задачи"
          onClick={() => setFilter('all')}
          isActive={filter === 'all'}
        />
        <FilterButton
          text="только завершенные"
          onClick={() => setFilter('completed')}
          isActive={filter === 'completed'}
        />
        <FilterButton
          text="только незавершенные"
          onClick={() => setFilter('incomplete')}
          isActive={filter === 'incomplete'}
        />
      </div>
      <TaskList tasks={tasks} action={removeTask} />
    </>
  );
};
