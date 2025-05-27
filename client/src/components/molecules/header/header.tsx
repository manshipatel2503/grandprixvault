import { Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Typography } from '../../atoms/typography/typography';
import { ThemeToggle } from '@/components/atoms';

export const Header = () => {
  return (
    <header className="bg-gradient-to-r from-brand-red to-brand-red-dark sticky top-0 z-50 w-full">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-white p-2 rounded-lg">
              <Trophy className="h-6 w-6 text-brand-red" aria-hidden="true" />
            </div>
            <Typography variant="h2" className="text-white">
              F1 Champions
            </Typography>
          </Link>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
