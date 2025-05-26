import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getRaceWinnersByYear } from '../services/f1.service';
import { DataTable, type TableColumn } from '../components/organisms/data-table';
import type { Circuit, RaceWinner } from '../types/api';
import Header from '../components/molecules/header';

export const Races = () => {
  const { year } = useParams<{ year: string }>();
  const yearNumber = parseInt(year || '2024');

  const {
    data: raceData,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['race-winners', yearNumber],
    queryFn: () => getRaceWinnersByYear(yearNumber),
    staleTime: 1000 * 60 * 60 * 2,
  });

  const columns: TableColumn<RaceWinner, keyof RaceWinner>[] = [
    { key: 'raceName', label: 'Race', sortable: true },
    { key: 'driverName', label: 'Winner', sortable: true },
    { key: 'constructorName', label: 'Constructor', sortable: true },
    { key: 'points', label: 'Points', sortable: true },
    {
      key: 'circuit',
      label: 'Circuit',
      sortable: true,
      render: (circuit) => (circuit as Circuit).name,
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

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Race Winners {yearNumber}</h1>
        <DataTable<RaceWinner>
          data={raceData?.winners || []}
          columns={columns}
          keyField="raceName"
          isLoading={isLoading}
          error={error as Error}
        />
      </div>
    </>
  );
};
