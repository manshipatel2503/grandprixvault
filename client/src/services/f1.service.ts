import api from './api';
import type { RaceWinner, SeasonChampion } from '../types/api';

export async function getSeasonChampions(): Promise<SeasonChampion[]> {
  const response = await api.get<SeasonChampion[]>('/api/seasons/champions');
  return response.data;
}

export async function getRaceWinnersByYear(year: number): Promise<RaceWinner[]> {
  const response = await api.get<RaceWinner[]>(`/api/races/${year}/winners`);
  return response.data;
}
