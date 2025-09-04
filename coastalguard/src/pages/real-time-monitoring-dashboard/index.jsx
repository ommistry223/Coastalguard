import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import AlertStatusIndicator from '../../components/ui/AlertStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import ThreatSummaryCard from './components/ThreatSummaryCard';
import SensorStatusIndicator from './components/SensorStatusIndicator';
import ActiveAlertsList from './components/ActiveAlertsList';
import ThreatFilterBar from './components/ThreatFilterBar';
import InteractiveMap from './components/InteractiveMap';
import WeatherWidget from './components/WeatherWidget';
import TideGaugeWidget from './components/TideGaugeWidget';
import AnomalyDetectionWidget from './components/AnomalyDetectionWidget';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import realtimeService from '../../services/realtimeService';
import * as supabase from '../../services/supabaseClient';

const RealTimeMonitoringDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState({
    threatType: 'all',
    severity: 'all',
    timeRange: '24h'
  });
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [weatherData, setWeatherData] = useState(null);
  const [activeAlerts, setActiveAlerts] = useState([]);
  const [sensors, setSensors] = useState([]);
  const [threats, setThreats] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const alertsWebSocketRef = useRef(null);

  // Initialize dashboard with real-time data
  useEffect(() => {
    const initializeDashboard = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all data from Supabase
        const [weather, threatsData, sensorsData, alertsData, anomaliesData] = await Promise.all([
          realtimeService.getCurrentWeather(25.7617, -80.1918),
          supabase.getThreats(),
          supabase.getSensors(),
          supabase.getAlerts(),
          supabase.getAnomalies()
        ]);

        setWeatherData(weather);
        setThreats(threatsData);
        setSensors(sensorsData);
        setActiveAlerts(alertsData);
        setAnomalies(anomaliesData);

        // If there's no data, maybe populate with some defaults for demonstration
        if (threatsData.length === 0) {
            console.log("No threats found in DB, consider seeding data.");
        }
        
        // Connect to alerts WebSocket
        alertsWebSocketRef.current = realtimeService.connectAlertsWebSocket();
        alertsWebSocketRef.current.onmessage = (event) => {
          const alertData = JSON.parse(event.data);
          setActiveAlerts(prevAlerts => [alertData, ...prevAlerts]);
        };
      } catch (err) {
        console.error('Error initializing dashboard:', err);
        setError('Failed to load dashboard data. Check your Supabase connection and configuration.');
      } finally {
        setLoading(false);
      }
    };

    initializeDashboard();

    // Real-time updates can be handled by Supabase Realtime in the future
    // For now, we'll keep a simple refresh timer
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds

    return () => {
      clearInterval(interval);
      if (alertsWebSocketRef.current) {
        alertsWebSocketRef.current.close();
      }
    };
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleMarkerClick = (marker) => {
    console.log('Marker clicked:', marker);
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Re-fetch all data from Supabase
      const [weather, threatsData, sensorsData, alertsData, anomaliesData] = await Promise.all([
        realtimeService.getCurrentWeather(25.7617, -80.1918),
        supabase.getThreats(),
        supabase.getSensors(),
        supabase.getAlerts(),
        supabase.getAnomalies()
      ]);

      setWeatherData(weather);
      setThreats(threatsData);
      setSensors(sensorsData);
      setActiveAlerts(alertsData);
      setAnomalies(anomaliesData);

      setLastUpdate(new Date());
    } catch (err) {
      console.error('Error refreshing data:', err);
      setError('Failed to refresh data. Check your Supabase connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendAlert = async (alertData) => {
    try {
      await realtimeService.sendAlert(alertData);
      // Add to local alerts list
      const newAlert = {
        id: Date.now(),
        ...alertData,
        timestamp: new Date()
      };
      setActiveAlerts(prev => [newAlert, ...prev]);
    } catch (err) {
      console.error('Error sending alert:', err);
      setError('Failed to send alert');
    }
  };

  if (loading && !weatherData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader" size={48} className="animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-foreground">Loading real-time dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
        sidebarExpanded={!sidebarCollapsed}
      />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main className={`pt-16 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'}`}>
        <div className="p-6">
          <NavigationBreadcrumbs />
          
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Real-time Monitoring Dashboard</h1>
              <p className="text-muted-foreground">
                Comprehensive coastal threat surveillance and emergency response coordination
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Last updated: {lastUpdate?.toLocaleTimeString()}</span>
              </div>
              
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={loading}>
                {loading ? (
                  <>
                    <Icon name="Loader" size={16} className="animate-spin mr-2" />
                    Refreshing...
                  </>
                ) : (
                  <>
                    <Icon name="RefreshCw" size={16} />
                    Refresh
                  </>
                )}
              </Button>
              
              <Link to="/alert-management-center">
                <Button variant="destructive" size="sm">
                  <Icon name="AlertTriangle" size={16} />
                  Create Alert
                </Button>
              </Link>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-center">
                <Icon name="AlertCircle" size={20} className="text-destructive mr-2" />
                <span className="text-destructive">{error}</span>
              </div>
            </div>
          )}

          {/* Threat Filter Bar */}
          <ThreatFilterBar filters={filters} onFilterChange={handleFilterChange} />

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Map Section */}
            <div className="xl:col-span-8">
              <div className="bg-card border border-border rounded-lg p-4 h-[600px]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Interactive Threat Map</h2>
                  <Link to="/interactive-threat-map">
                    <Button variant="outline" size="sm">
                      <Icon name="Maximize" size={16} />
                      Full Screen
                    </Button>
                  </Link>
                </div>
                <div className="h-[calc(100%-60px)]">
                  <InteractiveMap 
                    threats={threats}
                    sensors={sensors}
                    onMarkerClick={handleMarkerClick}
                  />
                </div>
              </div>
            </div>

            {/* Right Panel */}
            <div className="xl:col-span-4 space-y-6">
              {/* Active Alerts */}
              <div className="bg-card border border-border rounded-lg p-4">
                <ActiveAlertsList alerts={activeAlerts} />
              </div>

              {/* Sensor Status */}
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">Sensor Network</h3>
                  <div className="flex items-center space-x-1 text-xs text-success">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span>{sensors?.filter(s => s?.status === 'online')?.length}/{sensors?.length} Online</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {sensors?.map((sensor) => (
                    <SensorStatusIndicator key={sensor?.id} sensor={sensor} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Threat Summary Cards */}
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Active Threats Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {threats?.map((threat) => (
                <ThreatSummaryCard key={threat?.id} threat={threat} />
              ))}
            </div>
          </div>

          {/* Bottom Widgets */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <WeatherWidget weatherData={weatherData} />
            <TideGaugeWidget tideData={{
              current: {
                level: 3.2,
                trend: "rising"
              },
              maxLevel: 6.5,
              nextHigh: {
                time: "2:45 PM",
                level: "5.8"
              },
              nextLow: {
                time: "8:30 PM",
                level: "1.2"
              },
              hourlyData: [
                { time: "6AM", level: 2.1 },
                { time: "9AM", level: 4.8 },
                { time: "12PM", level: 2.9 },
                { time: "3PM", level: 5.2 },
                { time: "6PM", level: 1.8 },
                { time: "9PM", level: 4.1 }
              ]
            }} />
            <AnomalyDetectionWidget anomalies={anomalies} />
          </div>
        </div>
      </main>
      {/* Floating Components */}
      <AlertStatusIndicator position="floating" />
      <QuickActionToolbar />
    </div>
  );
};

export default RealTimeMonitoringDashboard;