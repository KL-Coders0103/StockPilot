import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { dark, toggleTheme } = useTheme();
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="p-2 rounded-lg border border-(--color-border) bg-(--color-surface) hover:bg-(--color-surface-2) text-(--color-text) transition-colors cursor-pointer"
    >
      {dark ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}