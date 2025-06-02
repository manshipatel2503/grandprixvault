import { Typography } from '@/components/atoms';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-brand-red to-brand-red-dark mt-auto text-white min-h-[200px] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-2 min-h-[80px]">
            <Typography variant="h3" className="text-white">
              F1 Champions
            </Typography>
            <Typography variant="muted" className="text-white/80">
              Celebrating legendary Formula 1 World Champions.
            </Typography>
          </div>

          {/* Placeholder Info */}
          <div className="space-y-2 min-h-[80px]">
            <Typography variant="h4" className="text-white">
              Did You Know?
            </Typography>
            <Typography variant="muted" className="text-white/80">
              The F1 World Championship has crowned champions since 1950.
            </Typography>
          </div>

          {/* Contact Info or Static Text */}
          <div className="space-y-2 min-h-[80px]">
            <Typography variant="h4" className="text-white">
              Stay Curious
            </Typography>
            <Typography variant="muted" className="text-white/80">
              Motorsport isn't just about speed—it's about history, skill, and legacy.
            </Typography>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-4">
          <Typography variant="muted" className="text-center text-white/80">
            © 2025 F1 World Champions Project
          </Typography>
        </div>
      </div>
    </footer>
  );
};
