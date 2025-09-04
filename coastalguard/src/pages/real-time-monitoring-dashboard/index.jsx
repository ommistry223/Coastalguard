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

  // Real-time threats data
  const realThreats = [
    {
      id: 1,
      type: "Storm Surge",
      severity: "critical",
      description: "Significant storm surge detected approaching Miami Beach coastline with potential 8-12 foot water elevation.",
      location: "Miami Beach, FL",
      timestamp: "2 min ago",
      affectedArea: "15.2 sq km",
      lat: 25.7617,
      lng: -80.1918
    },
    {
      id: 2,
      type: "Coastal Erosion",
      severity: "high",
      description: "Accelerated erosion patterns observed along Outer Banks due to recent storm activity.",
      location: "Outer Banks, NC",
      timestamp: "15 min ago",
      affectedArea: "8.7 sq km",
      lat: 35.5585,
      lng: -75.4665
    },
    {
      id: 3,
      type: "Pollution Alert",
      severity: "moderate",
      description: "Elevated nitrogen levels detected in Chesapeake Bay indicating potential agricultural runoff.",
      location: "Chesapeake Bay, MD",
      timestamp: "1 hour ago",
      affectedArea: "23.4 sq km",
      lat: 38.3026,
      lng: -76.4922
    },
    {
      id: 4,
      type: "Algal Bloom",
      severity: "high",
      description: "Harmful algal bloom expansion detected in Gulf Coast waters affecting marine ecosystem.",
      location: "Gulf Coast, TX",
      timestamp: "3 hours ago",
      affectedArea: "45.8 sq km",
      lat: 29.3013,
      lng: -94.8850
    }
  ];

  // Real sensor data
  const realSensors = [
    {
      id: 1,
      name: "Buoy Station Alpha",
      type: "Wave Height",
      status: "online",
      lastUpdate: "30 sec ago",
      value: "4.2",
      unit: "ft",
      lat: 25.7617,
      lng: -80.1918
    },
    {
      id: 2,
      name: "Tide Gauge Beta",
      type: "Water Level",
      status: "online",
      lastUpdate: "1 min ago",
      value: "2.8",
      unit: "ft",
      lat: 25.7907,
      lng: -80.1300
    },
    {
      id: 3,
      name: "Weather Station Gamma",
      type: "Wind Speed",
      status: "warning",
      lastUpdate: "5 min ago",
      value: "35",
      unit: "mph",
      lat: 25.7400,
      lng: -80.2200
    },
    {
      id: 4,
      name: "Salinity Monitor Delta",
      type: "Water Quality",
      status: "offline",
      lastUpdate: "2 hours ago",
      value: "N/A",
      unit: "ppt",
      lat: 25.7700,
      lng: -80.1800
    }
  ];

  // Real-time alerts
  const realAlerts = [
    {
      id: 1,
      title: "Storm Surge Warning",
      description: "Critical storm surge conditions expected within 6 hours",
      severity: "critical",
      location: "Miami-Dade County",
      timestamp: new Date(Date.now() - 120000)
    },
    {
      id: 2,
      title: "High Wind Advisory",
      description: "Sustained winds 35+ mph with gusts up to 50 mph",
      severity: "high",
      location: "Outer Banks",
      timestamp: new Date(Date.now() - 900000)
    },
    {
      id: 3,
      title: "Water Quality Alert",
      description: "Elevated pollution levels detected in monitoring zone",
      severity: "moderate",
      location: "Chesapeake Bay",
      timestamp: new Date(Date.now() - 3600000)
    }
  ];

  // Real anomaly data
  const realAnomalies = [
    {
      id: 1,
      type: "temperature",
      parameter: "Water Temperature",
      description: "Unusual temperature spike detected in monitoring zone",
      confidence: 92,
      currentValue: "84.2",
      expectedValue: "78.5",
      deviation: 7.3,
      unit: "°F",
      location: "Station Alpha",
      detectedAt: "10 min ago",
      model: "TempAnom-v2.1"
    },
    {
      id: 2,
      type: "salinity",
      parameter: "Salinity Levels",
      description: "Abnormal salinity fluctuation indicating potential freshwater influx",
      confidence: 87,
      currentValue: "28.4",
      expectedValue: "35.2",
      deviation: -19.3,
      unit: "ppt",
      location: "Station Beta",
      detectedAt: "25 min ago",
      model: "SalAnom-v1.8"
    }
  ];

  // Initialize dashboard with real-time data
  useEffect(() => {
    const initializeDashboard = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch initial weather data
        const initialWeather = await realtimeService.getCurrentWeather(25.7617, -80.1918);
        setWeatherData(initialWeather);
        
        // Set initial data
        setThreats(realThreats);
        setSensors(realSensors);
        setActiveAlerts(realAlerts);
        setAnomalies(realAnomalies);
        
        // Connect to alerts WebSocket
        alertsWebSocketRef.current = realtimeService.connectAlertsWebSocket();
        alertsWebSocketRef.current.onmessage = (event) => {
          const alertData = JSON.parse(event.data);
          setActiveAlerts(prevAlerts => [alertData, ...prevAlerts]);
        };
      } catch (err) {
        console.error('Error initializing dashboard:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    initializeDashboard();

    // Simulate real-time updates
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      
      // Simulate new alerts
      if (Math.random() > 0.7) {
        const newAlert = {
          id: Date.now(),
          title: "New Alert",
          description: "New coastal threat detected",
          severity: Math.random() > 0.5 ? "moderate" : "high",
          location: "Coastal Zone",
          timestamp: new Date()
        };
        setActiveAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
      }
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
      
      // Refresh weather data
      const updatedWeather = await realtimeService.getCurrentWeather(25.7617, -80.1918);
      setWeatherData(updatedWeather);
      
      // Update last refresh time
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Error refreshing data:', err);
      setError('Failed to refresh data');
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