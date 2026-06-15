import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardHome from '../pages/DashboardHome.jsx';
import DistrictProfile from '../pages/DistrictProfile.jsx';
import IndicatorExplorer from '../pages/IndicatorExplorer.jsx';
import RankingPage from '../pages/RankingPage.jsx';
import RecommendationPage from '../pages/RecommendationPage.jsx';
import SchemeDashboard from '../pages/SchemeDashboard.jsx';
import SmartCitiesMission from '../pages/SmartCitiesMission.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardHome />} />
      <Route path="/district-profile" element={<DistrictProfile />} />
      <Route path="/smart-cities" element={<SmartCitiesMission />} />
      <Route path="/schemes" element={<SchemeDashboard />} />
      <Route path="/indicators" element={<IndicatorExplorer />} />
      <Route path="/rankings" element={<RankingPage />} />
      <Route path="/recommendations" element={<RecommendationPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
