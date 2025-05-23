import { Calendar, Trophy, Flag, Building2 } from 'lucide-react';
import { Typography } from '../atoms/typography';
import { Divider } from '../atoms/divider';

export const ChampionCard = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-white" />
            <Typography variant="heading" className="text-white">
              2027
            </Typography>
          </div>
          <Trophy className="h-6 w-6 text-yellow-300" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <Typography variant="subheading" className="text-gray-900">
          Freddy Richard
        </Typography>

        <Divider />

        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <Typography className="text-gray-600">Score</Typography>
            <Typography className="font-bold text-red-600">208</Typography>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
            <Flag className="h-4 w-4 text-gray-500" />
            <Typography className="text-gray-600">Nationality:</Typography>
            <Typography className="font-medium text-gray-900">INDIAN</Typography>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
            <Building2 className="h-4 w-4 text-gray-500" />
            <Typography className="text-gray-600">Constructor:</Typography>
            <Typography className="font-medium text-gray-900">Ferrari</Typography>
          </div>
        </div>
      </div>
    </div>
  );
};
