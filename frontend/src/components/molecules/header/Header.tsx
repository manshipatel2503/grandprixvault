import { Trophy } from 'lucide-react';
import { Typography } from '../../atoms/typography/Typography';
import { ThemeToggle } from '@/components/atoms';
import { useLocation, Link } from 'react-router-dom';

const NavigationLink = ({ className }: { className?: string }) => (
<Link
  to="/champions"
  className={`flex items-center gap-1 text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors justify-center ${className}`}
  aria-label="Back to seasons champions"
>
  <Trophy className="w-4 h-4" />
  <span className="text-sm font-medium">Champions</span>
</Link>
);

export const Header = () => {
  const location = useLocation();
  const isRacesPage = location?.pathname?.startsWith('/races/') ?? false;

  return (
    <header className="bg-gradient-to-r from-brand-red to-brand-red-dark sticky top-0 z-50 w-full">
      <div className="container px-4 pt-2">
        {/* Top Row */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo + Title */}
          <div className="flex items-center gap-2" aria-label="F1 Champions logo">
            <div className="bg-white p-2 rounded-lg">
              <Trophy className="h-6 w-6 text-brand-red" aria-hidden="true" />
            </div>
            <Typography variant="h2" className="text-white">
              F1 Champions
            </Typography>
          </div>

          {/* Right Side: theme + (desktop link) */}
          <div className="flex items-center gap-4">
            {/* Only show on sm+ */}
            {isRacesPage && <NavigationLink className="hidden sm:inline-flex" />}
            <ThemeToggle />
          </div>
        </div>

        {/* Bottom Row: mobile link */}
        {isRacesPage && (
          <div className="sm:hidden mt-2 text-center">
            <NavigationLink className="inline-block" />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
