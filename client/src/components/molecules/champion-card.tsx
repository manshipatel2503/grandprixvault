import { Calendar, Trophy, Flag, Building2 } from 'lucide-react';
import { Typography } from '../atoms/typography';
import type { SeasonChampion } from '../../types/api';

export const ChampionCard = (champion: SeasonChampion) => {
  return (
    <div className="bg-interface-card rounded-xl shadow-lg hover:shadow-xl overflow-hidden border border-f1-grayDark">
      <div className="bg-gradient-to-r to-f1-redDark from-f1-red px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-f1-white" />
            <Typography variant="heading" className="text-f1-white">
              {champion.year}
            </Typography>
          </div>
          <Trophy className="h-6 w-6 text-f1-yellow" />
        </div>
      </div>

      <div className="p-6 space-y-4">
        <Typography variant="subheading" className="text-black-dark">
          {champion.driverName}
        </Typography>

        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center justify-between p-3 bg-f1-grayLight rounded-lg">
            <Typography className="text-gray-dark">Score</Typography>
            <Typography className="text-f1-red font-extrabold"> {champion.points}</Typography>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-f1-grayLight rounded-lg">
            <Flag className="h-4 w-4 text-gray-default" />
            <Typography className="text-gray-default text-sm">Nationality:</Typography>
            <Typography className="font-medium text-gray-dark">
              {champion.driverNationality}
            </Typography>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-f1-grayLight rounded-lg">
            <Building2 className="h-4 w-4 text-gray-default" />
            <Typography className="text-gray-default text-sm">Constructor:</Typography>
            <Typography className="font-medium text-gray-dark ">
              {champion.constructorName}
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
};
