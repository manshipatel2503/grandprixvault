import { useQuery } from '@tanstack/react-query';
import { ChampionCard } from '../components/molecules/champion-card';
import Header from '../components/molecules/header';
import { getSeasonChampions } from '../services/f1.service';
import type { SeasonChampion } from '../types/api';
import { SearchBox } from '../components/molecules/search-box';

export const Champions = () => {
  const {
    data: champions = [],
    error,
    isLoading,
  } = useQuery({
    queryKey: ['champions'],
    queryFn: getSeasonChampions,
    staleTime: 1000 * 60 * 60 * 2,
  });

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-interface-foreground">Loading champions...</div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-interface-foreground">Error loading champions</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="flex justify-center p-10">
        <SearchBox value="" onChange={() => console.log('srearch chanegd')} />
      </div>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {champions.map((champion: SeasonChampion) => (
            <ChampionCard key={`${champion.year}-${champion.driverName}`} {...champion} />
          ))}
        </div>
      </div>
    </>
  );
};
