// src/routes/AppRouter.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Loader } from '../components/atoms';

const Champions = lazy(() => import('../pages/champions/champions'));
const Races = lazy(() => import('../pages/races/races'));

export function AppRouter() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Navigate to="/champions" />} />
        <Route path="/champions" element={<Champions />} />
        <Route path="/races/:year" element={<Races />} />
      </Routes>
    </Suspense>
  );
}
