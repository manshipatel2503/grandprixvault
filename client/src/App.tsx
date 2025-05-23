import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/tokens.css';
import { getSeasonChampions, getRaceWinnersByYear } from './services/f1.service';
import { Champions } from './pages';
import { Races } from './pages';

export default function App() {
  useEffect(() => {
    const fetchChampion = async () => {
      const championData = await getSeasonChampions();
      console.log('champion data', championData);
      const raceWinners = await getRaceWinnersByYear(2024);
      console.log('race winners', raceWinners);
    };

    fetchChampion();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/champions" />} />
        <Route path="/champions" element={<Champions />} />
        <Route path="/races/:year" element={<Races />} />
      </Routes>
    </Router>
  );
}
