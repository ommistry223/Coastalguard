import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LoginPage from './pages/login';
import InteractiveThreatMap from './pages/interactive-threat-map';
import HistoricalDataAnalytics from './pages/historical-data-analytics';
import RealTimeMonitoringDashboard from './pages/real-time-monitoring-dashboard';
import AlertManagementCenter from './pages/alert-management-center';
import Register from './pages/register';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AlertManagementCenter />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/interactive-threat-map" element={<InteractiveThreatMap />} />
        <Route path="/historical-data-analytics" element={<HistoricalDataAnalytics />} />
        <Route path="/real-time-monitoring-dashboard" element={<RealTimeMonitoringDashboard />} />
        <Route path="/alert-management-center" element={<AlertManagementCenter />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
