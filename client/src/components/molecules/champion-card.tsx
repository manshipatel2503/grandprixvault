import { Calendar, Trophy, Flag, Building2 } from 'lucide-react';
import { Typography } from '../atoms/typography';
import type { SeasonChampion } from '../../types/api';

interface ChampionCardProps extends SeasonChampion {
  onClick?: () => void;
}

export const ChampionCard = ({ onClick, ...champion }: ChampionCardProps) => {
  return (
    <div
      className="bg-card rounded-xl shadow-lg hover:shadow-xl overflow-hidden border border-border cursor-pointer transition-transform hover:scale-105"
      onClick={onClick}
    >
      <div className="bg-gradient-to-r from-brand-gray to-brand-carbon px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-white" />
            <Typography variant="h3" className="text-white">
              {champion.year}
            </Typography>
          </div>
          <Trophy className="h-6 w-6 text-brand-yellow" />
        </div>
      </div>

      <div className="p-6 space-y-4">
        <Typography variant="h4" className="text-foreground">
          {champion.driverName}
        </Typography>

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
            <Flag className="h-4 w-4 text-muted-foreground" />
            <Typography variant="small" className="text-muted-foreground">
              Nationality:
            </Typography>
            <Typography variant="body" className="font-medium text-foreground">
              {champion.driverNationality}
            </Typography>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <Typography variant="small" className="text-muted-foreground">
              Constructor:
            </Typography>
            <Typography variant="body" className="font-medium text-foreground">
              {champion.constructorName}
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
};
