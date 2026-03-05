import styles from './FilterButton.module.css';

interface IFilterButtonProps {
  text: string;
  isActive: boolean;
  onClick: () => void;
}

export const FilterButton = ({ text, isActive, onClick }: IFilterButtonProps) => {
  return (
    <button
      className={`${styles.button} ${isActive ? styles.active : ''}`}
      type="button"
      onClick={onClick}
    >
      {text}
    </button>
  );
};
