import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import AlertStatusIndicator from '../../components/ui/AlertStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import MapContainer from './components/MapContainer';
import LayerControls from './components/LayerControls';
import MapToolbar from './components/MapToolbar';
import MapLegend from './components/MapLegend';
import ThreatInfoPanel from './components/ThreatInfoPanel';
import TimelineControls from './components/TimelineControls';
import LocationSearch from '../../components/ui/LocationSearch';
import realtimeService from '../../services/realtimeService';
import Icon from '../../components/AppIcon';

const InteractiveThreatMap = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Map state
  const [activeLayers, setActiveLayers] = useState({
    threats: true,
    sensors: true,
    emergency: false,
    weather: true
  });
  const [activeTool, setActiveTool] = useState('pan');
  const [selectedThreat, setSelectedThreat] = useState(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userLocation, setUserLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  
  // Panel visibility states
  const [showLayerControls, setShowLayerControls] = useState(true);
  const [showLegend, setShowLegend] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  // Get user's location and weather data
  useEffect(() => {
    const getUserLocation = async () => {
      try {
        setLoadingLocation(true);
        const location = await realtimeService.getCurrentLocation();
        setUserLocation(location);
        
        // Get weather data for user's location
        const weather = await realtimeService.getCurrentWeather(
          location.lat,
          location.lng
        );
        setWeatherData(weather);
      } catch (error) {
        console.error('Error getting user location or weather:', error);
      } finally {
        setLoadingLocation(false);
      }
    };
    
    getUserLocation();
    
    // Set up real-time updates
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000); // Update every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.key === 'Escape') {
        setSelectedThreat(null);
        setActiveTool('pan');
      } else if (e?.key === 'f' || e?.key === 'F') {
        handleFullscreen();
      } else if (e?.key === 'l' || e?.key === 'L') {
        setShowLayerControls(!showLayerControls);
      } else if (e?.key === 'i' || e?.key === 'I') {
        setShowInfo(!showInfo);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showLayerControls, showInfo]);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleLayerToggle = (layerId) => {
    setActiveLayers(prev => ({
      ...prev,
      [layerId]: !prev?.[layerId]
    }));
  };

  const handleToolSelect = (toolId) => {
    setActiveTool(toolId);
    if (toolId !== 'info') {
      setSelectedThreat(null);
    }
  };

  const handleThreatSelect = (threat) => {
    setSelectedThreat(threat);
    setActiveTool('info');
  };

  const handleLocationSearch = (location) => {
    setSearchLocation(location.name);
    // In a real app, this would update the map view
    console.log('Searching for location:', location);
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleTimeChange = (newTime) => {
    setCurrentTime(newTime);
  };

  const handleRefresh = async () => {
    if (!userLocation) return;
    
    try {
      setLoadingLocation(true);
      
      // Refresh weather data
      const weather = await realtimeService.getCurrentWeather(
        userLocation.lat,
        userLocation.lng
      );
      setWeatherData(weather);
      
      // Update time
      setCurrentTime(new Date());
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setLoadingLocation(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Interactive Threat Map - CoastalGuard</title>
        <meta name="description" content="Real-time interactive map showing coastal threats, sensor networks, and emergency response resources with comprehensive geographic visualization." />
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
        <main 
          className={`pt-16 transition-all duration-300 ${
            sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-72'
          }`}
        >
          <div className="p-6">
            {/* Navigation Breadcrumbs */}
            <NavigationBreadcrumbs />

            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Interactive Threat Map</h1>
                <p className="text-muted-foreground mt-1">
                  Real-time coastal threat visualization and monitoring system
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Refresh Button */}
                <button 
                  onClick={handleRefresh}
                  className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors bg-muted/50 hover:bg-muted p-2 rounded-md"
                  disabled={loadingLocation}
                >
                  {loadingLocation ? (
                    <Icon name="Loader" size={16} className="animate-spin" />
                  ) : (
                    <Icon name="RefreshCw" size={16} />
                  )}
                  <span>Refresh</span>
                </button>
                
                {/* Alert Status */}
                <AlertStatusIndicator position="header" />
              </div>
            </div>

            {/* Location Search and Weather Data */}
            <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Location Search */}
              <div className="md:col-span-2">
                <LocationSearch onLocationSelect={handleLocationSearch} />
              </div>
              
              {/* Current Weather Snippet */}
              {weatherData && (
                <div className="bg-card border border-border rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center">
                    <Icon name={getWeatherIcon(weatherData.condition)} size={24} className="text-accent mr-2" />
                    <div>
                      <div className="text-sm font-medium">{weatherData.temperature}°F</div>
                      <div className="text-xs text-muted-foreground">{weatherData.condition}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="text-sm flex items-center">
                      <Icon name="Wind" size={14} className="mr-1" />
                      <span>{weatherData.windSpeed} mph</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {userLocation ? 'Current Location' : 'Default Location'}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Map Container */}
            <div className="relative h-[calc(100vh-12rem)] bg-card border border-border rounded-lg overflow-hidden shadow-elevation-1">
              {/* Main Map */}
              <MapContainer
                activeLayers={activeLayers}
                selectedThreat={selectedThreat}
                onThreatSelect={handleThreatSelect}
                activeTool={activeTool}
                searchLocation={searchLocation}
                currentTime={currentTime}
              />

              {/* Layer Controls */}
              <LayerControls
                isVisible={showLayerControls}
                onToggle={() => setShowLayerControls(!showLayerControls)}
                activeLayers={activeLayers}
                onLayerToggle={handleLayerToggle}
              />

              {/* Map Toolbar */}
              <MapToolbar
                onToolSelect={handleToolSelect}
                activeTool={activeTool}
                onSearch={handleLocationSearch}
                onFullscreen={handleFullscreen}
              />

              {/* Map Legend */}
              <MapLegend
                isVisible={showLegend}
                onToggle={() => setShowLegend(!showLegend)}
              />

              {/* Threat Info Panel */}
              <ThreatInfoPanel
                selectedThreat={selectedThreat}
                onClose={() => setSelectedThreat(null)}
              />

              {/* Timeline Controls */}
              <TimelineControls
                isVisible={showTimeline}
                onToggle={() => setShowTimeline(!showTimeline)}
                onTimeChange={handleTimeChange}
              />

              {/* Info Panel */}
              {showInfo && (
                <div className="absolute top-16 right-4 w-64 bg-card border border-border rounded-lg p-4 shadow-elevation-2 z-10">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold">Map Information</h3>
                    <button 
                      onClick={() => setShowInfo(false)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <Icon name="X" size={16} />
                    </button>
                  </div>
                  
                  <div className="space-y-3 text-xs">
                    <p>This map displays real-time coastal threats based on current weather conditions and sensor data.</p>
                    
                    <div>
                      <strong>Legend:</strong>
                      <ul className="mt-1 space-y-1">
                        <li className="flex items-center">
                          <span className="w-3 h-3 rounded-full bg-red-500 mr-2"></span>
                          Critical Threats
                        </li>
                        <li className="flex items-center">
                          <span className="w-3 h-3 rounded-full bg-orange-500 mr-2"></span>
                          High Threats
                        </li>
                        <li className="flex items-center">
                          <span className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>
                          Moderate Threats
                        </li>
                        <li className="flex items-center">
                          <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
                          Sensor Locations
                        </li>
                        <li className="flex items-center">
                          <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                          Your Location
                        </li>
                      </ul>
                    </div>
                    
                    <p>Click on any threat or sensor marker for detailed information.</p>
                    
                    <div>
                      <strong>Data Sources:</strong>
                      <ul className="mt-1">
                        <li>• OpenWeatherMap API</li>
                        <li>• Google Maps</li>
                        <li>• Real-time sensor network</li>
                      </ul>
                    </div>
                    
                    <p className="text-muted-foreground">Last updated: {currentTime.toLocaleTimeString()}</p>
                  </div>
                </div>
              )}

              {/* Map Status Bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-card/90 backdrop-blur-sm border-t border-border p-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <span>Active Layers: {Object.values(activeLayers)?.filter(Boolean)?.length}</span>
                    <span>Tool: {activeTool}</span>
                    {selectedThreat && <span>Selected: {selectedThreat?.title}</span>}
                  </div>
                  <div className="flex items-center space-x-4">
                    <span>Last Update: {currentTime?.toLocaleTimeString()}</span>
                    <button
                      onClick={() => setShowTimeline(!showTimeline)}
                      className="hover:text-foreground transition-colors duration-200"
                    >
                      Timeline
                    </button>
                    <button
                      onClick={() => setShowLegend(!showLegend)}
                      className="hover:text-foreground transition-colors duration-200"
                    >
                      Legend
                    </button>
                    <button
                      onClick={() => setShowInfo(!showInfo)}
                      className="hover:text-foreground transition-colors duration-200"
                    >
                      Info
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Text */}
            <div className="mt-4 text-xs text-muted-foreground">
              <p>
                <strong>Keyboard Shortcuts:</strong> 
                Press 'F' for fullscreen, 'L' to toggle layers, 'I' for information, 'Esc' to clear selection. 
                Click on threat markers for detailed information.
              </p>
            </div>
          </div>
        </main>

        {/* Quick Action Toolbar */}
        <QuickActionToolbar />
      </div>
    </>
  );
};

// Helper function to get weather icon
const getWeatherIcon = (condition) => {
  switch (condition?.toLowerCase()) {
    case 'sunny': case 'clear':
      return 'Sun';
    case 'cloudy': case 'overcast': case 'clouds':
      return 'Cloud';
    case 'rainy': case 'rain':
      return 'CloudRain';
    case 'stormy': case 'thunderstorm':
      return 'CloudLightning';
    case 'windy':
      return 'Wind';
    case 'snow':
      return 'Snowflake';
    case 'fog': case 'mist':
      return 'CloudFog';
    default:
      return 'Cloud';
  }
};

export default InteractiveThreatMap;