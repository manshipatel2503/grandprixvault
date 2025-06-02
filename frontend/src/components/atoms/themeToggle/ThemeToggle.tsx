import { Moon, Sun } from 'lucide-react';
import { Button } from '../button/Button';
import { useTheme } from '@/hooks/useTheme';

/**
 * ThemeToggle button to switch between light and dark themes.
 * Displays sun or moon icon based on current theme state.
 */
export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      onClick={toggleTheme}
      size="sm"
      ariaLabel={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      className="p-2 bg-brand-black opacity-80"
    >
      {theme === 'light' ? (
        <Moon className="h-5 w-5 " aria-hidden="true" />
      ) : (
        <Sun className="h-5 w-5" aria-hidden="true" />
      )}
    </Button>
  );
};
