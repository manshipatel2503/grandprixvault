import { useQuery } from '@tanstack/react-query';
import { useParams, useLocation } from 'react-router-dom';
import { getRaceWinnersByYear } from '@/services/f1.service';
import { DataTable, type TableColumn } from '@/components/organisms/data-table/data-table';
import type { Circuit, RaceWinner, SeasonChampion } from '@/types/api';
import Header from '@/components/molecules/header/header';
import { Trophy, Flag, ExternalLink } from 'lucide-react';
import { SearchBox } from '@/components/molecules/search-box/search-box';
import { Typography } from '@/components/atoms/typography/typography';
import { useState, useMemo, useEffect } from 'react';
import { Loader } from '@/components/atoms';
import { logger } from '@/utils/logger';

export const Races = () => {
  const { year } = useParams<{ year: string }>();
  const location = useLocation();
  const selectedChampion = location.state?.selectedChampion as SeasonChampion | undefined;
  const yearNumber = parseInt(year || '2024');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    return () => logger.info('Races page unmounted', { year: yearNumber });
  }, [yearNumber]);

  const {
    data: raceData,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['race-winners', yearNumber],
    queryFn: () => getRaceWinnersByYear(yearNumber),
    staleTime: 1000 * 60 * 60 * 2,
  });

  const filteredRaces = useMemo(() => {
    if (!raceData?.winners) return [];
    if (!searchQuery.trim()) return raceData.winners;

    const searchLower = searchQuery.toLowerCase();
    const filtered = raceData.winners.filter((race) => {
      return (
        race.raceName.toLowerCase().includes(searchLower) ||
        race.driverName.toLowerCase().includes(searchLower) ||
        race.constructorName.toLowerCase().includes(searchLower) ||
        race.circuit.name.toLowerCase().includes(searchLower)
      );
    });

    return filtered;
  }, [raceData?.winners, searchQuery]);

  const columns: TableColumn<RaceWinner, keyof RaceWinner>[] = [
    { key: 'raceName', label: 'Race', sortable: true },
    {
      key: 'driverName',
      label: 'Winner',
      sortable: true,
      render: (_, row) => (
        <span className="flex items-center gap-1">
          {row.driverName}
          {row.driverId === selectedChampion?.driverId && (
            <Trophy
              className="w-4 h-4 text-yellow-500"
              aria-label="Champion trophy"
              aria-hidden="false"
            />
          )}
        </span>
      ),
    },
    {
      key: 'constructorName',
      label: 'Constructor',
      sortable: true,
      render: (_, row) => (
        <div
          className="flex items-center gap-1.5 group cursor-pointer hover:text-primary transition-colors"
          role="button"
          tabIndex={0}
          aria-label={`Open ${row.constructorName} profile`}
          onClick={(e) => {
            e.stopPropagation();
            logger.debug('Constructor link clicked', {
              constructor: row.constructorName,
              url: row.constructorUrl,
            });
            window.open(row.constructorUrl, '_blank');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              window.open(row.constructorUrl, '_blank');
            }
          }}
        >
          <span>{row.constructorName}</span>
          <ExternalLink
            className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors"
            aria-label={`Open ${row.constructorName} profile`}
          />
        </div>
      ),
    },
    { key: 'points', label: 'Points', sortable: true },
    {
      key: 'circuit',
      label: 'Circuit',
      sortable: true,
      render: (circuit) => {
        const circuitData = circuit as Circuit;
        return (
          <div
            className="flex items-center gap-1.5 group cursor-pointer hover:text-primary transition-colors"
            role="button"
            tabIndex={0}
            aria-label={`Open ${circuitData.name} circuit profile`}
            onClick={(e) => {
              e.stopPropagation();
              window.open(circuitData.url, '_blank');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.open(circuitData.url, '_blank');
              }
            }}
          >
            <span>{circuitData.name}</span>
            <ExternalLink
              className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors"
              aria-label={`Open ${circuitData.name} circuit profile`}
            />
          </div>
        );
      },
      sortBy: (row) => row.circuit.name,
    },
    {
      key: 'raceDate',
      label: 'Date',
      sortable: true,
      render: (date) => new Date(date as string).toLocaleDateString(),
      sortBy: (row) => new Date(row.raceDate).getTime(),
    },
  ];

  if (isLoading) {
    logger.debug('Loading race data', { year: yearNumber });
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div
            className="flex justify-center items-center min-h-[400px]"
            role="status"
            aria-busy="true"
          >
            <Loader size="lg" color="text-primary" />
          </div>
        </div>
      </>
    );
  }

  if (error) {
    logger.error('Error loading race data', { year: yearNumber, error });
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-red-500 py-8" role="alert">
            Error loading race data. Please try again later.
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-2">
              <Flag className="h-6 w-6 text-primary" aria-hidden="true" />
              <Typography variant="h2" className="text-foreground">
                {yearNumber} Race Results
              </Typography>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <SearchBox
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search races..."
                className="w-full sm:w-64"
              />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DataTable<RaceWinner>
            data={filteredRaces}
            columns={columns}
            keyField="raceName"
            isLoading={isLoading}
            error={error ? new Error(String(error)) : undefined}
            rowClassName={(row: RaceWinner) =>
              selectedChampion && row.driverId === selectedChampion.driverId
                ? 'bg-brand-yellow-light font-bold text-brand-high-light'
                : ''
            }
          />
        </div>
      </div>
    </>
  );
};

export default Races;
