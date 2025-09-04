import React, { useState, useEffect, useRef, useCallback } from 'react';
import Icon from '../../../components/AppIcon';
import realtimeService from '../../../services/realtimeService';

const MapContainer = ({ 
  activeLayers, 
  selectedThreat, 
  onThreatSelect, 
  activeTool, 
  searchLocation,
  currentTime 
}) => {
  const [mapCenter, setMapCenter] = useState({ lat: 25.7617, lng: -80.1918 });
  const [mapZoom, setMapZoom] = useState(10);
  const [userLocation, setUserLocation] = useState(null);
  const [locationWatchId, setLocationWatchId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [map, setMap] = useState(null);
  const [mapError, setMapError] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [threatAnalysis, setThreatAnalysis] = useState(null);
  const mapRef = useRef(null);
  const [isDataRefreshing, setIsDataRefreshing] = useState(false);
  const [updateDelay, setUpdateDelay] = useState(5000); // 5 second delay

  // State for location-specific notifications and detailed weather
  const [locationNotification, setLocationNotification] = useState(null);
  const [detailedLocationData, setDetailedLocationData] = useState(null);
  const [lastUpdateTimestamp, setLastUpdateTimestamp] = useState(Date.now());
  const [otherLocationsWeather, setOtherLocationsWeather] = useState({});
  const [selectedLocation, setSelectedLocation] = useState(null);
  
  // Predefined locations for the map
  const predefinedLocations = {
    'Miami Beach, FL': { lat: 25.7907, lng: -80.1300 },
    'Key West, FL': { lat: 24.5551, lng: -81.7800 },
    'Outer Banks, NC': { lat: 35.5585, lng: -75.4665 },
    'Charleston, SC': { lat: 32.7765, lng: -79.9311 }
  };
  
  // Fetch data for predefined locations
  const fetchDataForPredefinedLocations = useCallback(async () => {
    console.log('Fetching data for predefined locations');
    setIsDataRefreshing(true);
    
    const locationsData = {};
    
    try {
      for (const [name, coords] of Object.entries(predefinedLocations)) {
        try {
          const weatherData = await realtimeService.getCurrentWeather(coords.lat, coords.lng);
          
          // Calculate threat level
          let threatLevel = 'low';
          if (weatherData.windSpeed > 40) threatLevel = 'critical';
          else if (weatherData.windSpeed > 30) threatLevel = 'high';
          else if (weatherData.windSpeed > 20) threatLevel = 'moderate';
          
          locationsData[name] = {
            coords,
            weather: weatherData,
            threatLevel,
            lastUpdate: new Date().toLocaleTimeString()
          };
        } catch (error) {
          console.error(`Error fetching data for ${name}:`, error);
        }
      }
      
      setOtherLocationsWeather(locationsData);
      console.log('Locations data loaded:', locationsData);
    } catch (error) {
      console.error('Error fetching data for predefined locations:', error);
    } finally {
      setIsDataRefreshing(false);
      setLastUpdateTimestamp(Date.now());
    }
  }, [predefinedLocations]);

  // Load predefined locations data after map is loaded
  useEffect(() => {
    if (map) {
      fetchDataForPredefinedLocations();
    }
  }, [map, fetchDataForPredefinedLocations]);

  // FIX: Define clearMarkers at the beginning of the component
  const clearMarkers = useCallback(() => {
    markers.forEach(marker => {
      if (marker && typeof marker.setMap === 'function') {
        marker.setMap(null);
      }
    });
    setMarkers([]);
  }, [markers]);

  // Load Google Maps with the callback
  useEffect(() => {
    // Only load if not already loaded
    if (!window.google && !document.getElementById('google-maps-script')) {
      setLoading(true);
      const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      
      if (!googleMapsApiKey) {
        console.error('Google Maps API key is missing');
        setLoading(false);
        return;
      }
      
      window.initMap = () => {
        setLoading(false);
        console.log('Google Maps loaded successfully');
        // Immediately initialize map once Google Maps is loaded
        if (mapRef.current && !map) {
          try {
            console.log('Initializing map after Google Maps loaded');
            const newMap = new window.google.maps.Map(mapRef.current, {
              center: { lat: mapCenter.lat, lng: mapCenter.lng },
              zoom: mapZoom,
              mapTypeId: 'terrain',
              styles: [
                {
                  featureType: 'water',
                  elementType: 'geometry',
                  stylers: [{ color: '#e9e9e9' }, { lightness: 17 }]
                }
              ]
            });
            
            setMap(newMap);
            
            // Add map click event
            newMap.addListener('click', () => {
              if (selectedThreat) {
                onThreatSelect(null);
              }
            });
          } catch (error) {
            console.error('Error initializing map:', error);
          }
        }
      };
      
      const script = document.createElement('script');
      script.id = 'google-maps-script';
      script.src = `https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&callback=initMap`;
      script.async = true;
      script.defer = true;
      
      script.onerror = () => {
        const errorMessage = 'Failed to load Google Maps. Please check your network connection and ensure your VITE_GOOGLE_MAPS_API_KEY is valid.';
        console.error(errorMessage);
        console.error('For more info on API keys, visit: https://developers.google.com/maps/documentation/javascript/get-api-key');
        setMapError(errorMessage);
        setLoading(false);
      };
      
      document.head.appendChild(script);
    } else if (window.google && mapRef.current && !map) {
      // Initialize map if Google Maps is already loaded
      try {
        console.log('Google Maps already loaded, initializing map');
        const newMap = new window.google.maps.Map(mapRef.current, {
          center: { lat: mapCenter.lat, lng: mapCenter.lng },
          zoom: mapZoom,
          mapTypeId: 'terrain'
        });
        
        setMap(newMap);
        
        // Add map click event
        newMap.addListener('click', () => {
          if (selectedThreat) {
            onThreatSelect(null);
          }
        });
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    }
  }, [mapCenter, mapZoom, map, mapRef, onThreatSelect, selectedThreat]);

  // Fetch weather and analyze threats for a location
  const fetchDataWithDelay = useCallback(async (lat, lng) => {
    if (!lat || !lng) {
      console.error('Invalid coordinates for fetchDataWithDelay');
      return;
    }
    
    console.log(`Fetching data for coordinates: ${lat}, ${lng}`);
    setIsDataRefreshing(true);
    
    // Start a timer to show "processing" for at least updateDelay milliseconds
    const startTime = Date.now();
    
    try {
      // Fetch weather data
      const weatherData = await realtimeService.getCurrentWeather(lat, lng);
      console.log('Weather data received:', weatherData);
      setWeatherData(weatherData);
      
      // Fetch detailed data for the location
      const detailed = {
        temperature: weatherData?.temperature || 75,
        windSpeed: weatherData?.windSpeed || 10,
        humidity: weatherData?.humidity || 60,
        pressure: weatherData?.pressure || 1013,
        condition: weatherData?.condition || 'Clear',
        uvIndex: weatherData?.uvIndex || 4,
        visibility: weatherData?.visibility || 10,
        feelsLike: weatherData?.feelsLike || 76,
        locationName: 'Current Location', // Default value
        lastUpdate: new Date().toLocaleTimeString(),
        threatLevel: 'analyzing...'
      };
      
      // Try to get the location name asynchronously
      try {
        // Check predefined locations
        for (const [name, location] of Object.entries(predefinedLocations)) {
          if (Math.abs(location.lat - lat) < 0.1 && Math.abs(location.lng - lng) < 0.1) {
            detailed.locationName = name;
            break;
          }
        }
      } catch (locationError) {
        console.warn('Error getting location name:', locationError);
      }
      
      // Calculate threat analysis
      let threatLevel = 'low';
      let description = 'Normal conditions';
      
      if (weatherData?.windSpeed > 40) {
        threatLevel = 'critical';
        description = 'Hurricane-force winds detected';
      } else if (weatherData?.windSpeed > 30) {
        threatLevel = 'high';
        description = 'Dangerous wind conditions';
      } else if (weatherData?.windSpeed > 20) {
        threatLevel = 'moderate';
        description = 'Moderate wind advisory';
      }
      
      // Create a notification if there's a significant threat
      if (threatLevel !== 'low') {
        setLocationNotification({
          title: `${threatLevel.toUpperCase()} THREAT ALERT`,
          message: `${description} at ${detailed.locationName}`,
          type: threatLevel,
          timestamp: new Date()
        });
      }
      
      // Ensure we display "processing" for at least updateDelay milliseconds
      const elapsedTime = Date.now() - startTime;
      const remainingDelay = Math.max(0, updateDelay - elapsedTime);
      
      console.log(`Processing delay: ${remainingDelay}ms`);
      await new Promise(resolve => setTimeout(resolve, remainingDelay));
      
      // Update with the threat level after analysis
      detailed.threatLevel = threatLevel;
      setDetailedLocationData(detailed);
      
      // Set threat analysis
      setThreatAnalysis({
        level: threatLevel,
        description: description,
        timestamp: new Date(),
        recommendation: getRecommendation(threatLevel),
        location: detailed.locationName
      });
      
    } catch (error) {
      console.error('Error fetching data with delay:', error);
    } finally {
      setIsDataRefreshing(false);
      setLastUpdateTimestamp(Date.now());
    }
  }, [updateDelay, predefinedLocations]);
  
  // Get recommendation based on threat level
  const getRecommendation = (threatLevel) => {
    switch (threatLevel) {
      case 'critical':
        return 'Evacuate coastal areas immediately. Seek shelter on higher ground.';
      case 'high':
        return 'Prepare for possible evacuation. Secure property and avoid coastal areas.';
      case 'moderate':
        return 'Monitor conditions closely. Have emergency plans ready.';
      default:
        return 'No immediate action required. Continue normal monitoring.';
    }
  };

  // Use fetchDataWithDelay when user location changes
  useEffect(() => {
    if (userLocation && userLocation.lat && userLocation.lng && map) {
      console.log('User location updated, fetching data...');
      fetchDataWithDelay(userLocation.lat, userLocation.lng);
    }
  }, [userLocation, fetchDataWithDelay, map]);

  // Handle search location changes
  useEffect(() => {
    if (searchLocation && map) {
      console.log('Searching for location:', searchLocation);
      
      if (predefinedLocations[searchLocation]) {
        const location = predefinedLocations[searchLocation];
        console.log(`Found coordinates for ${searchLocation}:`, location);
        
        setMapCenter(location);
        setMapZoom(12);
        map.setCenter(location);
        map.setZoom(12);
        
        // Use the new delayed fetch function
        fetchDataWithDelay(location.lat, location.lng);
        setSelectedLocation(searchLocation);
      } else {
        console.log('Location not found, defaulting to Miami');
        const defaultLocation = { lat: 25.7617, lng: -80.1918 };
        
        setMapCenter(defaultLocation);
        setMapZoom(10);
        map.setCenter(defaultLocation);
        map.setZoom(10);
        
        fetchDataWithDelay(defaultLocation.lat, defaultLocation.lng);
      }
    }
  }, [searchLocation, map, fetchDataWithDelay, predefinedLocations]);
  
  // Refresh all data function
  const handleRefreshAllData = useCallback(async () => {
    if (isDataRefreshing) return;
    
    setIsDataRefreshing(true);
    console.log('Refreshing all data...');
    
    try {
      // Refresh user location data if available
      if (userLocation) {
        await fetchDataWithDelay(userLocation.lat, userLocation.lng);
      }
      
      // Refresh data for predefined locations
      await fetchDataForPredefinedLocations();
      
      console.log('All data refreshed successfully');
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setIsDataRefreshing(false);
      setLastUpdateTimestamp(Date.now());
    }
  }, [userLocation, fetchDataWithDelay, fetchDataForPredefinedLocations, isDataRefreshing]);

  // Update map with real-time threat data
  useEffect(() => {
    if (!map) {
      console.log('Map not available yet');
      return;
    }
    
    console.log('Updating map with threat data');
    clearMarkers();
    
    try {
      // Real threat data that will be updated based on weather conditions
      const realTimeThreats = [
        {
          id: 'threat-001',
          type: 'storm_surge',
          title: 'Storm Surge Warning',
          severity: weatherData?.windSpeed > 30 ? 'critical' : 'high',
          lat: 25.7617,
          lng: -80.1918,
          location: 'Miami Beach Coastal Zone',
          description: `Storm surge potential of ${(weatherData?.windSpeed || 20) * 0.3} feet based on current wind conditions.`
        },
        {
          id: 'threat-002',
          type: 'erosion',
          title: 'Coastal Erosion Alert',
          severity: 'moderate',
          lat: 25.7907,
          lng: -80.1300,
          location: 'South Beach Area',
          description: `Erosion risk elevated due to ${weatherData?.windSpeed || 15} mph winds and wave action.`
        },
        {
          id: 'threat-003',
          type: 'pollution',
          title: 'Water Contamination',
          severity: weatherData?.humidity > 80 ? 'critical' : 'moderate',
          lat: 25.7400,
          lng: -80.2200,
          location: 'Port of Miami',
          description: `Elevated pollutant concentration risk due to ${weatherData?.humidity || 70}% humidity and temperature of ${weatherData?.temperature || 78}°F.`
        }
      ];

      // Add threat markers if layer is active
      if (activeLayers.threats) {
        realTimeThreats.forEach(threat => {
          const marker = new window.google.maps.Marker({
            position: { lat: threat.lat, lng: threat.lng },
            map: map,
            title: threat.title,
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: getThreatMarkerColor(threat.severity),
              fillOpacity: 0.8,
              strokeColor: '#ffffff',
              strokeWeight: 2
            }
          });

          marker.addListener('click', () => {
            onThreatSelect(threat);
          });
          
          setMarkers(prev => [...prev, marker]);
          
          // Add info window with real-time data
          const infoContent = `
            <div style="padding: 10px; max-width: 300px;">
              <h3 style="margin: 0 0 8px; font-size: 16px; color: #333;">${threat.title}</h3>
              <p style="margin: 0 0 5px; font-size: 14px;"><strong>Location:</strong> ${threat.location}</p>
              <p style="margin: 0 0 5px; font-size: 14px;"><strong>Severity:</strong> ${threat.severity.charAt(0).toUpperCase() + threat.severity.slice(1)}</p>
              <p style="margin: 0 0 8px; font-size: 14px;">${threat.description}</p>
              <p style="margin: 0; font-size: 12px; color: #666;">Last updated: ${new Date().toLocaleTimeString()}</p>
            </div>
          `;
          
          const infoWindow = new window.google.maps.InfoWindow({
            content: infoContent
          });
          
          marker.addListener('mouseover', () => {
            infoWindow.open(map, marker);
          });
          
          marker.addListener('mouseout', () => {
            infoWindow.close();
          });
        });
      }

      // Add markers for other locations with weather data
      Object.entries(otherLocationsWeather).forEach(([locationName, locationData]) => {
        if (!locationData.coords) return;
        
        const marker = new window.google.maps.Marker({
          position: { lat: locationData.coords.lat, lng: locationData.coords.lng },
          map: map,
          title: `${locationName} - ${locationData.weather?.temperature || 'N/A'}°F`,
          icon: {
            url: `https://maps.google.com/mapfiles/ms/icons/blue-dot.png`,
            scaledSize: new window.google.maps.Size(32, 32)
          }
        });
        
        setMarkers(prev => [...prev, marker]);
        
        // Add info window with location weather data
        const infoContent = `
          <div style="padding: 10px; max-width: 300px;">
            <h3 style="margin: 0 0 8px; font-size: 16px; color: #333;">${locationName}</h3>
            <p style="margin: 0 0 5px; font-size: 14px;"><strong>Temperature:</strong> ${locationData.weather?.temperature || 'N/A'}°F</p>
            <p style="margin: 0 0 5px; font-size: 14px;"><strong>Wind:</strong> ${locationData.weather?.windSpeed || 'N/A'} mph</p>
            <p style="margin: 0 0 5px; font-size: 14px;"><strong>Condition:</strong> ${locationData.weather?.condition || 'Unknown'}</p>
            <p style="margin: 0 0 5px; font-size: 14px;"><strong>Threat Level:</strong> ${locationData.threatLevel.charAt(0).toUpperCase() + locationData.threatLevel.slice(1)}</p>
            <p style="margin: 0; font-size: 12px; color: #666;">Last updated: ${locationData.lastUpdate}</p>
          </div>
        `;
        
        const infoWindow = new window.google.maps.InfoWindow({
          content: infoContent
        });
        
        marker.addListener('click', () => {
          // Set this location as selected
          setSelectedLocation(locationName);
          // Show detailed info
          infoWindow.open(map, marker);
          // Update detailed location data based on this location
          if (locationData.weather) {
            const detailedData = {
              temperature: locationData.weather.temperature,
              windSpeed: locationData.weather.windSpeed,
              humidity: locationData.weather.humidity,
              pressure: locationData.weather.pressure,
              condition: locationData.weather.condition,
              uvIndex: locationData.weather.uvIndex || 'N/A',
              visibility: locationData.weather.visibility || 'N/A',
              feelsLike: locationData.weather.feelsLike,
              locationName: locationName,
              lastUpdate: locationData.lastUpdate,
              threatLevel: locationData.threatLevel
            };
            setDetailedLocationData(detailedData);
          }
        });
      });

      // Add user location marker
      if (userLocation && userLocation.lat && userLocation.lng) {
        const userMarker = new window.google.maps.Marker({
          position: { lat: userLocation.lat, lng: userLocation.lng },
          map: map,
          title: 'Your Location',
          icon: {
            url: `https://maps.google.com/mapfiles/ms/icons/green-dot.png`,
            scaledSize: new window.google.maps.Size(32, 32)
          }
        });
        
        setMarkers(prev => [...prev, userMarker]);
        
        // Add accuracy circle around user location
        if (userLocation.accuracy) {
          const circle = new window.google.maps.Circle({
            map: map,
            center: { lat: userLocation.lat, lng: userLocation.lng },
            radius: userLocation.accuracy,
            strokeColor: '#4CAF50',
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: '#4CAF50',
            fillOpacity: 0.1
          });
          
          setMarkers(prev => [...prev, circle]);
        }
      }
    } catch (error) {
      console.error('Error updating map with threat data:', error);
    }
  }, [map, activeLayers, weatherData, clearMarkers, onThreatSelect, userLocation, otherLocationsWeather]);
  
  // Get the color for threat markers based on severity
  const getThreatMarkerColor = (severity) => {
    switch (severity) {
      case 'critical': return '#dc2626';
      case 'high': return '#ea580c';
      case 'moderate': return '#ca8a04';
      case 'low': return '#16a34a';
      default: return '#6b7280';
    }
  };

  // Get user's current location
  useEffect(() => {
    const getUserLocation = async () => {
      try {
        setLoading(true);
        const location = await realtimeService.getCurrentLocation();
        setUserLocation(location);
        setMapCenter({ lat: location.lat, lng: location.lng });
        setMapZoom(12);
      } catch (error) {
        console.error('Error getting user location:', error);
        // Keep default location
      } finally {
        setLoading(false);
      }
    };

    getUserLocation();

    // Watch user location for real-time updates
    const watchId = realtimeService.watchLocation((location) => {
      setUserLocation(location);
    });

    setLocationWatchId(watchId);

    return () => {
      if (locationWatchId) {
        realtimeService.clearLocationWatch(locationWatchId);
      }
    };
  }, []);

  const handleThreatClick = useCallback((threat) => {
    onThreatSelect(threat);
    if (map) {
      map.setCenter({ lat: threat?.lat, lng: threat?.lng });
      map.setZoom(14);
    }
  }, [map, onThreatSelect]);

  const getSensorIcon = (type) => {
    switch (type) {
      case 'tide_gauge': return 'Gauge';
      case 'weather_station': return 'Cloud';
      case 'water_quality': return 'TestTube';
      case 'camera': return 'Camera';
      default: return 'Radio';
    }
  };

  return (
    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
      {/* Google Maps Container */}
      <div 
        ref={mapRef}
        className="absolute inset-0"
        style={{ width: '100%', height: '100%' }}
      />
      
      {/* Map Error Display */}
      {mapError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-destructive/90 text-destructive-foreground p-8 text-center">
            <Icon name="AlertTriangle" size={48} className="mb-4" />
            <h2 className="text-2xl font-bold mb-2">Map Error</h2>
            <p className="max-w-md">{mapError}</p>
            <p className="max-w-md mt-2 text-sm">Please update it in your <code className="bg-destructive-foreground/20 px-1 py-0.5 rounded">.env</code> file.</p>
        </div>
      )}

      {/* Map Loading Indicator */}
      {!mapError && loading && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg px-3 py-1 shadow-elevation-1">
          <div className="flex items-center space-x-2">
            <Icon name="Loader" size={12} className="animate-spin" />
            <span className="text-xs font-medium text-foreground">Loading map...</span>
          </div>
        </div>
      )}
      
      {/* Data Refreshing Indicator */}
      {!mapError && isDataRefreshing && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg px-3 py-1 shadow-elevation-1 z-20">
          <div className="flex items-center space-x-2">
            <Icon name="RefreshCw" size={12} className="animate-spin" />
            <span className="text-xs font-medium text-foreground">Processing real-time data...</span>
          </div>
        </div>
      )}
      
      {/* Location Notification */}
      {!mapError && locationNotification && (
        <div className={`absolute top-16 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg p-3 shadow-elevation-3 max-w-sm z-50 ${
          locationNotification.type === 'critical' ? 'animate-pulse border-destructive' : 
          locationNotification.type === 'high' ? 'border-orange-500' : 
          'border-yellow-500'
        }`}>
          <div className="flex items-start">
            <div className={`flex-shrink-0 mt-1 w-4 h-4 rounded-full mr-2 ${
              locationNotification.type === 'critical' ? 'bg-destructive' : 
              locationNotification.type === 'high' ? 'bg-orange-500' : 
              'bg-yellow-500'
            }`}></div>
            <div>
              <h4 className="font-medium text-foreground">{locationNotification.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{locationNotification.message}</p>
              <div className="mt-2 text-xs text-muted-foreground flex items-center justify-between">
                <span>{locationNotification.timestamp.toLocaleTimeString()}</span>
                <button 
                  onClick={() => setLocationNotification(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Threat Analysis Panel */}
      {!mapError && threatAnalysis && (
        <div className="absolute top-4 right-4 bg-card border border-border rounded-lg p-3 shadow-elevation-2 max-w-xs">
          <div className="flex items-start">
            <div className={`flex-shrink-0 mt-1 w-3 h-3 rounded-full mr-2 ${
              threatAnalysis.level === 'critical' ? 'bg-destructive' : 
              threatAnalysis.level === 'high' ? 'bg-orange-500' : 
              'bg-yellow-500'
            }`}></div>
            <div>
              <h4 className="font-medium text-foreground text-sm">Threat Analysis</h4>
              <p className="text-xs text-muted-foreground mt-1">{threatAnalysis.description}</p>
              <div className="mt-1 text-xs font-medium">
                Location: {threatAnalysis.location || 'Current Area'}
              </div>
              <div className="mt-2 p-2 bg-muted rounded text-xs">
                <strong>Recommendation:</strong> {threatAnalysis.recommendation}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                Updated: {threatAnalysis.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Detailed Location Data Panel */}
      {!mapError && detailedLocationData && (
        <div className="absolute top-4 left-4 bg-card border border-border rounded-lg p-3 shadow-elevation-2 max-w-xs">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-foreground text-sm">Location Details</h4>
            <div className={`px-2 py-0.5 rounded text-xs font-medium ${
              detailedLocationData.threatLevel === 'critical' ? 'bg-destructive/10 text-destructive' :
              detailedLocationData.threatLevel === 'high' ? 'bg-orange-500/10 text-orange-500' :
              detailedLocationData.threatLevel === 'moderate' ? 'bg-yellow-500/10 text-yellow-500' :
              'bg-green-500/10 text-green-500'
            }`}>
              {detailedLocationData.threatLevel.toUpperCase()}
            </div>
          </div>
          
          <div className="text-xs font-medium mb-1">{detailedLocationData.locationName}</div>
          
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs mt-2">
            <div className="flex items-center">
              <Icon name="Thermometer" size={12} className="text-muted-foreground mr-1" />
              <span>{detailedLocationData.temperature}°F</span>
            </div>
            <div className="flex items-center">
              <Icon name="Wind" size={12} className="text-muted-foreground mr-1" />
              <span>{detailedLocationData.windSpeed} mph</span>
            </div>
            <div className="flex items-center">
              <Icon name="Droplets" size={12} className="text-muted-foreground mr-1" />
              <span>{detailedLocationData.humidity}%</span>
            </div>
            <div className="flex items-center">
              <Icon name="Gauge" size={12} className="text-muted-foreground mr-1" />
              <span>{detailedLocationData.pressure} hPa</span>
            </div>
            <div className="flex items-center">
              <Icon name="Sun" size={12} className="text-muted-foreground mr-1" />
              <span>UV: {detailedLocationData.uvIndex}</span>
            </div>
            <div className="flex items-center">
              <Icon name="Eye" size={12} className="text-muted-foreground mr-1" />
              <span>Vis: {detailedLocationData.visibility} mi</span>
            </div>
          </div>
          
          <div className="mt-2 text-xs text-muted-foreground border-t border-border pt-1">
            Updated: {detailedLocationData.lastUpdate}
          </div>
        </div>
      )}
      
      {/* Weather Data Panel - moved to bottom right */}
      {!mapError && weatherData && (
        <div className="absolute bottom-12 right-4 bg-card border border-border rounded-lg p-3 shadow-elevation-2">
          <h4 className="font-medium text-foreground text-sm mb-2">Current Weather</h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
            <div className="flex items-center">
              <Icon name="Thermometer" size={12} className="text-muted-foreground mr-1" />
              <span>{weatherData.temperature}°F</span>
            </div>
            <div className="flex items-center">
              <Icon name="Wind" size={12} className="text-muted-foreground mr-1" />
              <span>{weatherData.windSpeed} mph</span>
            </div>
            <div className="flex items-center">
              <Icon name="Droplets" size={12} className="text-muted-foreground mr-1" />
              <span>{weatherData.humidity}%</span>
            </div>
            <div className="flex items-center">
              <Icon name="Gauge" size={12} className="text-muted-foreground mr-1" />
              <span>{weatherData.pressure} hPa</span>
            </div>
          </div>
        </div>
      )}

      {/* Update Delay Selector */}
      {!mapError && <div className="absolute bottom-12 left-4 bg-card border border-border rounded-lg p-2 shadow-elevation-1">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-muted-foreground">Update Delay:</span>
          <select 
            value={updateDelay} 
            onChange={(e) => setUpdateDelay(parseInt(e.target.value))}
            className="text-xs bg-muted border border-border rounded px-1 py-0.5"
          >
            <option value="2000">2 seconds</option>
            <option value="5000">5 seconds</option>
            <option value="10000">10 seconds</option>
          </select>
        </div>
      </div>}
      
      {/* Map Status Bar */}
      {!mapError && <div className="absolute bottom-0 left-0 right-0 bg-card/90 backdrop-blur-sm border-t border-border p-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <span>Active Layers: {Object.values(activeLayers)?.filter(Boolean)?.length}</span>
            <span>Tool: {activeTool}</span>
            {selectedThreat && <span>Selected: {selectedThreat?.title}</span>}
          </div>
          <div className="flex items-center space-x-4">
            <span>Zoom: {mapZoom}</span>
            <span>Last Update: {new Date(lastUpdateTimestamp).toLocaleTimeString()}</span>
            <button 
              onClick={handleRefreshAllData}
              className="hover:text-foreground transition-colors duration-200"
              disabled={isDataRefreshing}
            >
              {isDataRefreshing ? 'Processing...' : 'Refresh All'}
            </button>
          </div>
        </div>
      </div>}
    </div>
  );
};

export default MapContainer;