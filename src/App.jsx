import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './layout/Sidebar';
import Topbar from './layout/Topbar';
import HomePage from './pages/HomePage';
import PredictorPage from './pages/PredictorPage';
import TeamDashboardPage from './pages/TeamDashboardPage';
import HeadToHeadPage from './pages/HeadToHeadPage';
import SeasonAnalysisPage from './pages/SeasonAnalysisPage';
import Toast from './components/Toast';
import {
  fetchH2H,
  fetchSeason,
  fetchTeamDashboard,
  fetchTeams,
  fetchTeamStats,
  fetchVenues,
  predictMatch,
} from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const [teams, setTeams] = useState([]);
  const [venues, setVenues] = useState([]);
  const [teamStats, setTeamStats] = useState([]);

  const [teamLoading, setTeamLoading] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [teamData, setTeamData] = useState(null);

  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const [h2hLoading, setH2hLoading] = useState(false);
  const [h2hSelectors, setH2hSelectors] = useState({ team1: '', team2: '' });
  const [h2hData, setH2hData] = useState(null);

  const [seasonYear, setSeasonYear] = useState(2024);
  const [seasonLoading, setSeasonLoading] = useState(false);
  const [seasonData, setSeasonData] = useState(null);

  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const init = async () => {
      try {
        const [teamsData, venuesData, teamStatsData] = await Promise.all([fetchTeams(), fetchVenues(), fetchTeamStats()]);
        setTeams(teamsData || []);
        setVenues(venuesData || []);
        setTeamStats(teamStatsData || []);
      } catch {
        setToast('Failed to load initial data');
      }
    };

    init();
  }, []);

  useEffect(() => {
    if (!selectedTeam) return;
    const load = async () => {
      setTeamLoading(true);
      try {
        const data = await fetchTeamDashboard(selectedTeam);
        setTeamData(data);
      } catch {
        setToast('Could not load team dashboard');
      } finally {
        setTeamLoading(false);
      }
    };
    load();
  }, [selectedTeam]);

  useEffect(() => {
    if (!h2hSelectors.team1 || !h2hSelectors.team2) return;
    const load = async () => {
      setH2hLoading(true);
      try {
        const data = await fetchH2H(h2hSelectors.team1, h2hSelectors.team2);
        setH2hData(data);
      } catch {
        setToast('Could not load head-to-head data');
      } finally {
        setH2hLoading(false);
      }
    };
    load();
  }, [h2hSelectors]);

  useEffect(() => {
    const load = async () => {
      setSeasonLoading(true);
      try {
        const data = await fetchSeason(seasonYear);
        setSeasonData(data);
      } catch {
        setToast('Could not load season analysis');
      } finally {
        setSeasonLoading(false);
      }
    };
    load();
  }, [seasonYear]);

  const handlePredict = async (form) => {
    if (Object.values(form).some((v) => !v)) {
      setToast('Please complete all fields before prediction');
      return;
    }

    setPredicting(true);
    setPrediction(null);
    try {
      const data = await predictMatch(form);
      setPrediction(data);
    } catch {
      setToast('Prediction failed. Please try again.');
    } finally {
      setPredicting(false);
    }
  };

  const renderPage = useMemo(() => {
    switch (activeTab) {
      case 'predictor':
        return (
          <PredictorPage
            teams={teams}
            venues={venues}
            onPredict={handlePredict}
            predicting={predicting}
            result={prediction}
          />
        );
      case 'team':
        return (
          <TeamDashboardPage
            teams={teams}
            selectedTeam={selectedTeam}
            setSelectedTeam={setSelectedTeam}
            loading={teamLoading}
            data={teamData}
          />
        );
      case 'h2h':
        return (
          <HeadToHeadPage
            teams={teams}
            selectors={h2hSelectors}
            setSelectors={setH2hSelectors}
            loading={h2hLoading}
            data={h2hData}
          />
        );
      case 'season':
        return <SeasonAnalysisPage year={seasonYear} setYear={setSeasonYear} loading={seasonLoading} data={seasonData} />;
      default:
        return <HomePage loading={!teamStats.length} teamStats={teamStats} />;
    }
  }, [
    activeTab,
    h2hData,
    h2hLoading,
    h2hSelectors,
    prediction,
    predicting,
    seasonData,
    seasonLoading,
    seasonYear,
    selectedTeam,
    teamData,
    teamLoading,
    teamStats,
    teams,
    venues,
  ]);

  return (
    <div className="min-h-screen bg-mesh bg-fixed p-4">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className={`transition-all duration-300 ${collapsed ? 'ml-28' : 'ml-[284px]'}`}>
        <Topbar />
        <AnimatePresence mode="wait">{renderPage}</AnimatePresence>
      </main>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}
