import { Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Typography } from '../atoms/typography';

export const Header = () => {
  return (
    <header className="bg-gradient-to-r to-f1-redDark from-f1-red sticky top-0 z-50 w-full">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-white-dark p-2 rounded-lg ">
              <Trophy className="h-6 w-6 text-f1-red" aria-hidden="true" />
            </div>
            <Typography variant="heading" className="text-white-dark">
              F1 Champions
            </Typography>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
