import { Trophy } from 'lucide-react';
import { Typography } from '../../atoms/typography/Typography';
import { ThemeToggle } from '@/components/atoms';
import { useLocation, Link } from 'react-router-dom';

export const Header = () => {
  const location = useLocation();
  const isRacesPage = location?.pathname?.startsWith('/races/') ?? false;

  return (
    <header className="bg-gradient-to-r from-brand-red to-brand-red-dark sticky top-0 z-50 w-full">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2" aria-label="F1 Champions logo">
          <div className="bg-white p-2 rounded-lg">
            <Trophy className="h-6 w-6 text-brand-red" aria-hidden="true" />
          </div>
          <Typography variant="h2" className="text-white">
            F1 Champions
          </Typography>
        </div>
        <div className="flex items-center gap-4">
          {isRacesPage && (
            <Link
              to="/champions"
              className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors"
              aria-label="Back to seasons champions"
            >
              <span className="text-sm font-medium">Seasons Champions</span>
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
