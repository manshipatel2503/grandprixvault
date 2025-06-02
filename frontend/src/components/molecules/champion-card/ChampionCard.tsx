import { Calendar, Trophy, Flag, Building2, ExternalLink } from 'lucide-react';
import { Typography } from '@/components/atoms';
import type { SeasonChampion } from '../../../types/api';

interface ChampionCardProps extends SeasonChampion {
  onClick?: () => void;
}

/**
 * ChampionCard component displays detailed information about a Formula 1 season champion.
 * Shows year, driver name with optional profile link, points scored, nationality, and constructor info.
 * Constructor and driver links open in a new tab without triggering the card's onClick event.
 * The card is keyboard accessible and includes visual hover/focus effects.
 */
export const ChampionCard = ({ onClick, ...champion }: ChampionCardProps) => {
  const handleConstructorClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (champion.constructorUrl) {
      window.open(champion.constructorUrl, '_blank');
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className="bg-card rounded-xl shadow-lg hover:shadow-xl overflow-hidden border border-border cursor-pointer transition-transform hover:scale-105"
      onClick={onClick}
      aria-label={`${champion.driverName} champion card`}
    >
      <div className="bg-gradient-to-r from-brand-gray to-brand-carbon px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-white" aria-hidden="true" />
            <Typography variant="h3" className="text-white">
              {champion.year}
            </Typography>
          </div>
          <Trophy className="h-6 w-6 text-brand-yellow" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Typography variant="h4" className="text-foreground">
            {champion.driverName}
          </Typography>
          {champion.driverUrl && (
            <ExternalLink
              className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                window.open(champion.driverUrl, '_blank');
              }}
              aria-label={`Open ${champion.driverName}'s profile`}
            />
          )}
        </div>

        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <Typography variant="body" className="text-muted-foreground">
              Score
            </Typography>
            <Typography variant="body" className="text-primary font-extrabold">
              {champion.points}
            </Typography>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
            <Flag className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Typography variant="small" className="text-muted-foreground">
              Nationality:
            </Typography>
            <Typography variant="small" className="font-medium text-foreground">
              {champion.driverNationality}
            </Typography>
          </div>

          <div
            className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
            onClick={handleConstructorClick}
          >
            <Building2 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Typography variant="small" className="text-muted-foreground">
              Constructor:
            </Typography>
            <div className="flex items-center gap-1.5 group">
              <Typography
                variant="small"
                className="font-medium text-foreground group-hover:text-primary transition-colors"
              >
                {champion.constructorName}
              </Typography>
              {champion.constructorUrl && (
                <ExternalLink
                  className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors"
                  aria-label={`Open ${champion.constructorName}'s profile`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
