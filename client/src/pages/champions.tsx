import { useQuery } from '@tanstack/react-query';
import { ChampionCard } from '../components/molecules/champion-card';
import Header from '../components/molecules/header';
import { getSeasonChampions } from '../services/f1.service';
import type { SeasonChampion } from '../types/api';
import { SearchBox } from '../components/molecules/search-box';
import { Layout } from '../components/organisms/layout';
import { Typography } from '../components/atoms/typography';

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
    <Layout>
      <div className="text-center space-y-4 mb-8">
        <Typography variant="h1" className="text-foreground">
          Formula 1 World Champions
        </Typography>
        <Typography variant="body" className="text-muted-foreground max-w-2xl mx-auto">
          Explore the greatest Formula 1 World Champions throughout history. Search by name,
          nationality, constructor, or year.
        </Typography>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-8">
        <SearchBox
          value=""
          onChange={(value) => console.log('search changed', value)}
          placeholder="Search champions, teams, or years..."
          className="w-full"
        />
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {champions.map((champion: SeasonChampion) => (
            <ChampionCard key={`${champion.year}-${champion.driverName}`} {...champion} />
          ))}
        </div>
      </div>
    </Layout>
  );
};
