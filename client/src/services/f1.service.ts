import api from './api';
import type { RaceWinnersResponse, SeasonChampion, SuccessResponse } from '../types/api';

export async function getSeasonChampions(): Promise<SeasonChampion[]> {
  const response = await api.get<SuccessResponse<SeasonChampion[]>>('/api/seasons/champions');
  return response.data.data;
}

export async function getRaceWinnersByYear(year: number): Promise<RaceWinnersResponse> {
  const response = await api.get<SuccessResponse<RaceWinnersResponse>>(
    `/api/races/${year}/winners`
  );
  return response.data.data;
}
