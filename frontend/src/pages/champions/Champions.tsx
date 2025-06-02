import { useQuery } from '@tanstack/react-query';
import type { SeasonChampion } from '@/types/api';
import { ChampionCard, SearchBox } from '@/components/molecules';
import { Layout } from '@/components/organisms';
import { Typography } from '@/components/atoms/typography/Typography';
import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader } from '@/components/atoms';
import { logger } from '@/utils/Logger';
import { getSeasonChampions } from '@/services/f1Service';

/**
 * Champions Component
 * 
 * Fetches and displays a searchable list of Formula 1 World Champions.
 * Features client-side filtering, sorting by year, and navigation on card click.
 * Handles loading and error states with ARIA roles for accessibility.
 * Uses memoization for performance and logs key user interactions.
 */
const Champions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const {
    data: champions = [],
    error,
    isLoading,
  } = useQuery({
    queryKey: ['champions'],
    queryFn: getSeasonChampions,
  });

  const filteredChampions = useMemo(() => {
    if (!searchTerm.trim()) {
      return [...champions].sort((a, b) => b.year - a.year);
    }

    const searchLower = searchTerm.toLowerCase();
    const filtered = champions.filter((champion) => {
      return (
        champion.driverName.toLowerCase().includes(searchLower) ||
        champion.driverNationality.toLowerCase().includes(searchLower) ||
        champion.constructorName.toLowerCase().includes(searchLower) ||
        champion.year.toString().includes(searchLower)
      );
    });

    return filtered.sort((a, b) => b.year - a.year);
  }, [champions, searchTerm]);

  const handleChampionClick = useCallback(
    (champion: SeasonChampion) => {
      logger.info('Champion selected', {
        year: champion.year,
        driver: champion.driverName,
      });

      navigate(`/races/${champion.year}`, {
        state: { selectedChampion: champion },
      });
    },
    [navigate, logger]
  );

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[400px]" aria-busy="true">
          <Loader size="lg" color="text-primary" />
        </div>
      </Layout>
    );
  }

  if (error) {
    logger.error('Error loading champions', { error });
    return (
      <Layout>
        <div role="alert" className="text-center text-brand-red py-8">
          Error loading champions. Please try again later.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="text-center space-y-4 mb-8">
        <Typography variant="h2" className="text-foreground">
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
          value={searchTerm}
          onChange={(value) => {
            logger.debug('Search term changed', { value });
            setSearchTerm(value);
          }}
          placeholder="Search champions, teams, or years..."
          className="w-full"
        />
      </div>

      <div className="container mx-auto px-4 py-8">
        {filteredChampions.length === 0 ? (
          <div role="alert" className="text-center text-muted-foreground">
            No champions found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredChampions.map((champion: SeasonChampion) => (
              <ChampionCard
                key={`${champion.year}-${champion.driverName}`}
                {...champion}
                onClick={() => {
                  handleChampionClick(champion);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Champions;
