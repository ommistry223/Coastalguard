import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import AlertStatusIndicator from '../../components/ui/AlertStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import AnalyticsFilters from './components/AnalyticsFilters';
import TrendAnalysisCharts from './components/TrendAnalysisCharts';
import ComparativeAnalysis from './components/ComparativeAnalysis';
import DataTable from './components/DataTable';
import AnalyticsSidebar from './components/AnalyticsSidebar';
import InteractiveMap from './components/InteractiveMap';
import CustomReportBuilder from './components/CustomReportBuilder';

import Button from '../../components/ui/Button';

const HistoricalDataAnalytics = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    dateRange: { start: '2024-01-01', end: '2024-09-01' },
    threatTypes: [],
    geographicAreas: [],
    dataSources: []
  });
  const [activeView, setActiveView] = useState('overview');

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleFiltersChange = (newFilters) => {
    setActiveFilters(newFilters);
  };

  const viewOptions = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'trends', label: 'Trend Analysis', icon: 'TrendingUp' },
    { id: 'comparison', label: 'Comparative Analysis', icon: 'GitCompare' },
    { id: 'map', label: 'Geographic View', icon: 'Map' },
    { id: 'data', label: 'Data Table', icon: 'Table' },
    { id: 'reports', label: 'Custom Reports', icon: 'FileText' }
  ];

  const renderMainContent = () => {
    switch (activeView) {
      case 'trends':
        return <TrendAnalysisCharts filters={activeFilters} />;
      case 'comparison':
        return <ComparativeAnalysis />;
      case 'map':
        return <InteractiveMap />;
      case 'data':
        return <DataTable filters={activeFilters} />;
      case 'reports':
        return <CustomReportBuilder />;
      default:
        return (
          <div className="space-y-6">
            <TrendAnalysisCharts filters={activeFilters} />
            <ComparativeAnalysis />
          </div>
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>Historical Data Analytics - CoastalGuard</title>
        <meta name="description" content="Comprehensive trend analysis and reporting capabilities for coastal threat patterns and environmental changes over time." />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header 
          onSidebarToggle={handleSidebarToggle}
          sidebarExpanded={!sidebarCollapsed}
        />

        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={handleSidebarCollapse}
        />

        {/* Main Content */}
        <main className={`pt-16 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-72'
        }`}>
          <div className="p-6">
            {/* Breadcrumbs */}
            <NavigationBreadcrumbs />

            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Historical Data Analytics
                </h1>
                <p className="text-muted-foreground">
                  Comprehensive trend analysis and reporting for coastal threat patterns and environmental changes
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <AlertStatusIndicator position="header" />
                <Button variant="outline" iconName="Download">
                  Export All Data
                </Button>
                <Button variant="default" iconName="Plus">
                  Create Report
                </Button>
              </div>
            </div>

            {/* View Navigation */}
            <div className="flex flex-wrap gap-2 mb-6 p-1 bg-muted rounded-lg">
              {viewOptions?.map((view) => (
                <Button
                  key={view?.id}
                  variant={activeView === view?.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveView(view?.id)}
                  iconName={view?.icon}
                  iconPosition="left"
                  className="flex-shrink-0"
                >
                  <span className="hidden sm:inline">{view?.label}</span>
                </Button>
              ))}
            </div>

            {/* Filters */}
            <AnalyticsFilters 
              onFiltersChange={handleFiltersChange}
              activeFilters={activeFilters}
            />

            {/* Content Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Main Content Area */}
              <div className="xl:col-span-3">
                {renderMainContent()}
              </div>

              {/* Analytics Sidebar */}
              <div className="xl:col-span-1">
                <AnalyticsSidebar />
              </div>
            </div>

            {/* Data Table - Always visible in overview */}
            {activeView === 'overview' && (
              <div className="mt-6">
                <DataTable filters={activeFilters} />
              </div>
            )}
          </div>
        </main>

        {/* Floating Components */}
        <AlertStatusIndicator position="floating" />
        <QuickActionToolbar />
      </div>
    </>
  );
};

export default HistoricalDataAnalytics;