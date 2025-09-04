import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import realtimeService from '../../../services/realtimeService';

const WeatherWidget = ({ weatherData: initialWeatherData }) => {
  const [weatherData, setWeatherData] = useState(initialWeatherData);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState({ lat: 25.7617, lng: -80.1918 }); // Default to Miami
  const [dangerAssessment, setDangerAssessment] = useState(null);
  const [updateTimer, setUpdateTimer] = useState(0);

  // Get user's current location on component mount and fetch weather
  useEffect(() => {
    const fetchLocationAndWeather = async () => {
      try {
        setLoading(true);
        // Try to get user's current location
        const userLocation = await realtimeService.getCurrentLocation();
        setLocation(userLocation);
        
        // Fetch current weather for user's location
        const weather = await realtimeService.getCurrentWeather(
          userLocation.lat, 
          userLocation.lng
        );
        setWeatherData(weather);
        
        // Fetch forecast data
        const forecastData = await realtimeService.getWeatherForecast(
          userLocation.lat,
          userLocation.lng
        );
        setForecast(forecastData);
        
        // Assess danger level based on weather conditions
        assessWeatherDanger(weather, forecastData);
      } catch (err) {
        console.error('Error fetching location or weather:', err);
        setError('Unable to fetch current weather data');
        // Use initial data as fallback
        if (initialWeatherData) {
          setWeatherData(initialWeatherData);
          assessWeatherDanger(initialWeatherData);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchLocationAndWeather();
    
    // Set up auto-refresh timer display
    const timerInterval = setInterval(() => {
      setUpdateTimer(prev => {
        if (prev <= 0) {
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Auto-refresh weather data every 30 seconds
    const refreshInterval = setInterval(() => {
      handleRefresh();
    }, 30000);

    return () => {
      clearInterval(timerInterval);
      clearInterval(refreshInterval);
    };
  }, [initialWeatherData]);

  // Assess danger level based on current weather and forecast
  const assessWeatherDanger = (currentWeather, forecastData = null) => {
    let dangerLevel = "safe";
    let dangerReasons = [];
    let precautions = [];
    
    // Wind speed danger assessment
    if (currentWeather.windSpeed > 50) {
      dangerLevel = "extreme";
      dangerReasons.push("Hurricane force winds detected");
      precautions.push("Evacuate if in coastal area", "Seek substantial shelter immediately");
    } else if (currentWeather.windSpeed > 39) {
      dangerLevel = "high";
      dangerReasons.push("Tropical storm force winds");
      precautions.push("Stay indoors", "Secure loose objects outside");
    } else if (currentWeather.windSpeed > 25) {
      dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : 2, 1);
      dangerLevel = ["safe", "moderate", "high"][dangerLevel];
      dangerReasons.push("Strong winds");
      precautions.push("Exercise caution outdoors");
    }
    
    // Temperature danger assessment
    if (currentWeather.temperature > 100) {
      dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : dangerLevel === "high" ? 2 : 3, 2);
      dangerLevel = ["safe", "moderate", "high", "extreme"][dangerLevel];
      dangerReasons.push("Extreme heat");
      precautions.push("Stay hydrated", "Avoid prolonged sun exposure");
    } else if (currentWeather.temperature > 90) {
      dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : 2, 1);
      dangerLevel = ["safe", "moderate", "high"][dangerLevel];
      dangerReasons.push("Heat advisory");
      precautions.push("Limit outdoor activities", "Stay hydrated");
    }
    
    // Humidity and heat index assessment
    if (currentWeather.temperature > 80 && currentWeather.humidity > 75) {
      const heatIndex = calculateHeatIndex(currentWeather.temperature, currentWeather.humidity);
      if (heatIndex > 105) {
        dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : dangerLevel === "high" ? 2 : 3, 2);
        dangerLevel = ["safe", "moderate", "high", "extreme"][dangerLevel];
        dangerReasons.push(`Dangerous heat index of ${heatIndex.toFixed(1)}°F`);
        precautions.push("Limit outdoor activity", "Seek air conditioning");
      } else if (heatIndex > 90) {
        dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : 2, 1);
        dangerLevel = ["safe", "moderate", "high"][dangerLevel];
        dangerReasons.push(`Elevated heat index of ${heatIndex.toFixed(1)}°F`);
        precautions.push("Take frequent breaks in shade");
      }
    }
    
    // Pressure drop assessment (rapid drops can indicate severe weather)
    if (currentWeather.pressure < 990) {
      dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : dangerLevel === "high" ? 2 : 3, 2);
      dangerLevel = ["safe", "moderate", "high", "extreme"][dangerLevel];
      dangerReasons.push("Very low pressure system");
      precautions.push("Monitor for severe weather");
    } else if (currentWeather.pressure < 1000) {
      dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : 2, 1);
      dangerLevel = ["safe", "moderate", "high"][dangerLevel];
      dangerReasons.push("Low pressure system");
      precautions.push("Be alert for changing weather conditions");
    }
    
    // Check forecast if available
    if (forecastData && forecastData.list && forecastData.list.length > 0) {
      // Look for worsening conditions in the next 24 hours
      const next24Hours = forecastData.list.slice(0, 8); // Assuming 3-hour intervals
      
      // Check for increasing wind speeds
      const maxForecastWind = Math.max(...next24Hours.map(item => item.wind?.speed || 0));
      if (maxForecastWind > currentWeather.windSpeed + 15) {
        dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : dangerLevel === "high" ? 2 : 3, 2);
        dangerLevel = ["safe", "moderate", "high", "extreme"][dangerLevel];
        dangerReasons.push(`Wind speeds increasing to ${maxForecastWind} mph in next 24h`);
        precautions.push("Prepare for worsening conditions");
      } else if (maxForecastWind > currentWeather.windSpeed + 10) {
        dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : 2, 1);
        dangerLevel = ["safe", "moderate", "high"][dangerLevel];
        dangerReasons.push(`Wind speeds increasing to ${maxForecastWind} mph in next 24h`);
      }
      
      // Check for severe weather conditions in forecast
      const hasSevereWeather = next24Hours.some(item => 
        item.weather && item.weather[0] && 
        ["Thunderstorm", "Tornado", "Hurricane", "Tropical Storm"].includes(item.weather[0].main)
      );
      
      if (hasSevereWeather) {
        dangerLevel = Math.max(dangerLevel === "safe" ? 0 : dangerLevel === "moderate" ? 1 : dangerLevel === "high" ? 2 : 3, 2);
        dangerLevel = ["safe", "moderate", "high", "extreme"][dangerLevel];
        dangerReasons.push("Severe weather in forecast");
        precautions.push("Have emergency kit ready", "Monitor weather alerts");
      }
    }
    
    // Set final danger assessment
    setDangerAssessment({
      level: dangerLevel,
      reasons: dangerReasons,
      precautions: precautions,
      timestamp: new Date()
    });
  };

  // Calculate heat index based on temperature and humidity
  const calculateHeatIndex = (temperature, humidity) => {
    // HI = -42.379 + 2.04901523*T + 10.14333127*RH - 0.22475541*T*RH - 6.83783e-3*T^2 - 5.481717e-2*RH^2 + 1.22874e-3*T^2*RH + 8.5282e-4*T*RH^2 - 1.99e-6*T^2*RH^2
    
    const T = temperature;
    const RH = humidity;
    
    return -42.379 + 
           2.04901523 * T + 
           10.14333127 * RH - 
           0.22475541 * T * RH - 
           0.00683783 * T * T - 
           0.05481717 * RH * RH + 
           0.00122874 * T * T * RH + 
           0.00085282 * T * RH * RH - 
           0.00000199 * T * T * RH * RH;
  };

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

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions?.[Math.round(degrees / 22.5) % 16];
  };
  
  const getDangerColor = (level) => {
    switch (level) {
      case 'extreme': return 'text-destructive';
      case 'high': return 'text-orange-500';
      case 'moderate': return 'text-yellow-500';
      case 'safe': return 'text-green-500';
      default: return 'text-muted-foreground';
    }
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      setError(null);
      setUpdateTimer(30);
      
      const weather = await realtimeService.getCurrentWeather(
        location.lat, 
        location.lng
      );
      setWeatherData(weather);
      
      // Fetch forecast data
      const forecastData = await realtimeService.getWeatherForecast(
        location.lat,
        location.lng
      );
      setForecast(forecastData);
      
      // Update danger assessment
      assessWeatherDanger(weather, forecastData);
    } catch (err) {
      console.error('Error refreshing weather data:', err);
      setError('Unable to refresh weather data');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !weatherData) {
    return (
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Weather Conditions</h3>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="Loader" size={12} className="animate-spin" />
            <span>Loading...</span>
          </div>
        </div>
        <div className="flex justify-center items-center h-32">
          <Icon name="Loader" size={32} className="animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Weather Conditions</h3>
        <div className="flex items-center space-x-2">
          {loading && (
            <Icon name="Loader" size={12} className="animate-spin text-muted-foreground" />
          )}
          <button 
            onClick={handleRefresh}
            className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            disabled={loading}
          >
            <Icon name="RefreshCw" size={12} />
            <span>Refresh ({updateTimer}s)</span>
          </button>
          <div className="text-xs text-muted-foreground">
            Updated {weatherData?.lastUpdate}
          </div>
        </div>
      </div>
      
      {error && (
        <div className="mb-4 p-2 bg-destructive/10 border border-destructive/20 rounded text-destructive text-sm">
          {error}
        </div>
      )}
      
      {/* Danger Assessment Alert */}
      {dangerAssessment && dangerAssessment.level !== 'safe' && (
        <div className={`mb-4 p-3 rounded border ${
          dangerAssessment.level === 'extreme' ? 'bg-destructive/10 border-destructive/30' : 
          dangerAssessment.level === 'high' ? 'bg-orange-500/10 border-orange-500/30' :
          'bg-yellow-500/10 border-yellow-500/30'
        }`}>
          <div className="flex items-start">
            <Icon 
              name={dangerAssessment.level === 'extreme' ? 'AlertTriangle' : 'AlertCircle'} 
              size={16} 
              className={getDangerColor(dangerAssessment.level) + ' mr-2 mt-0.5'} 
            />
            <div>
              <h4 className={`font-semibold text-sm ${getDangerColor(dangerAssessment.level)}`}>
                {dangerAssessment.level.charAt(0).toUpperCase() + dangerAssessment.level.slice(1)} Weather Alert
              </h4>
              <ul className="mt-1 text-xs space-y-1">
                {dangerAssessment.reasons.map((reason, index) => (
                  <li key={index}>{reason}</li>
                ))}
              </ul>
              {dangerAssessment.precautions.length > 0 && (
                <div className="mt-2">
                  <h5 className="text-xs font-semibold">Recommended Precautions:</h5>
                  <ul className="mt-1 text-xs space-y-1">
                    {dangerAssessment.precautions.map((precaution, index) => (
                      <li key={index}>• {precaution}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Current Temperature */}
        <div className="text-center">
          <Icon name={getWeatherIcon(weatherData?.condition)} size={32} className="text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-foreground">{weatherData?.temperature}°F</div>
          <div className="text-xs text-muted-foreground">{weatherData?.condition}</div>
        </div>

        {/* Wind */}
        <div className="text-center">
          <Icon name="Wind" size={24} className="text-primary mx-auto mb-2" />
          <div className="text-lg font-semibold text-foreground">{weatherData?.windSpeed} mph</div>
          <div className="text-xs text-muted-foreground">{getWindDirection(weatherData?.windDirection)}</div>
        </div>

        {/* Humidity */}
        <div className="text-center">
          <Icon name="Droplets" size={24} className="text-secondary mx-auto mb-2" />
          <div className="text-lg font-semibold text-foreground">{weatherData?.humidity}%</div>
          <div className="text-xs text-muted-foreground">Humidity</div>
        </div>

        {/* Pressure */}
        <div className="text-center">
          <Icon name="Gauge" size={24} className="text-warning mx-auto mb-2" />
          <div className="text-lg font-semibold text-foreground">{weatherData?.pressure} hPa</div>
          <div className="text-xs text-muted-foreground">Pressure</div>
        </div>
      </div>
      
      {/* Forecast Section */}
      {forecast && forecast.list && forecast.list.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-foreground mb-3">24-Hour Forecast</h4>
          <div className="flex overflow-x-auto pb-2 space-x-4">
            {forecast.list.slice(0, 8).map((period, index) => (
              <div key={index} className="flex-shrink-0 text-center">
                <div className="text-xs text-muted-foreground">
                  {new Date(period.dt * 1000).toLocaleTimeString([], {hour: 'numeric'})}
                </div>
                <Icon 
                  name={getWeatherIcon(period.weather[0]?.main)} 
                  size={20} 
                  className="mx-auto my-1" 
                />
                <div className="text-sm font-medium">{Math.round(period.main?.temp)}°F</div>
                <div className="text-xs text-muted-foreground">{Math.round(period.wind?.speed)} mph</div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Additional Weather Info */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Visibility:</span>
            <span className="text-foreground font-medium">{weatherData?.visibility} mi</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">UV Index:</span>
            <span className="text-foreground font-medium">{weatherData?.uvIndex}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Feels Like:</span>
            <span className="text-foreground font-medium">{weatherData?.feelsLike}°F</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Dew Point:</span>
            <span className="text-foreground font-medium">{weatherData?.dewPoint}°F</span>
          </div>
        </div>
      </div>
      
      {/* Weather Trend Analysis */}
      <div className="mt-4 pt-4 border-t border-border">
        <h4 className="text-sm font-semibold text-foreground mb-2">Weather Trend Analysis</h4>
        <div className="p-3 bg-muted/50 rounded-lg">
          <p className="text-xs">
            {generateWeatherAnalysis(weatherData, forecast, dangerAssessment)}
          </p>
        </div>
      </div>
    </div>
  );
};

// Generate detailed weather analysis based on current and forecast data
function generateWeatherAnalysis(currentWeather, forecast, dangerAssessment) {
  if (!currentWeather) return "Weather data unavailable.";
  
  let analysis = `Current conditions show ${currentWeather.condition?.toLowerCase() || "variable weather"} with temperatures at ${currentWeather.temperature}°F. `;
  
  // Wind analysis
  if (currentWeather.windSpeed > 30) {
    analysis += `Strong winds at ${currentWeather.windSpeed} mph pose significant hazards. `;
  } else if (currentWeather.windSpeed > 15) {
    analysis += `Moderate winds at ${currentWeather.windSpeed} mph may cause minor disruptions. `;
  } else {
    analysis += `Light winds at ${currentWeather.windSpeed} mph. `;
  }
  
  // Pressure system analysis
  if (currentWeather.pressure < 990) {
    analysis += `The very low pressure system (${currentWeather.pressure} hPa) indicates severe weather potential. `;
  } else if (currentWeather.pressure < 1000) {
    analysis += `The low pressure system (${currentWeather.pressure} hPa) suggests changing weather patterns. `;
  } else if (currentWeather.pressure > 1020) {
    analysis += `The high pressure system (${currentWeather.pressure} hPa) typically brings stable conditions. `;
  }
  
  // Forecast trend analysis
  if (forecast && forecast.list && forecast.list.length > 0) {
    const next12Hours = forecast.list.slice(0, 4);
    
    // Temperature trend
    const tempStart = next12Hours[0]?.main?.temp;
    const tempEnd = next12Hours[next12Hours.length - 1]?.main?.temp;
    
    if (tempEnd - tempStart > 5) {
      analysis += `Temperatures are expected to rise significantly over the next 12 hours. `;
    } else if (tempStart - tempEnd > 5) {
      analysis += `Temperatures are expected to drop over the next 12 hours. `;
    } else {
      analysis += `Temperatures should remain relatively stable. `;
    }
    
    // Weather condition changes
    const conditions = next12Hours.map(h => h.weather[0]?.main).filter(Boolean);
    const uniqueConditions = [...new Set(conditions)];
    
    if (uniqueConditions.length > 1) {
      analysis += `Weather conditions will change from ${uniqueConditions[0]} to ${uniqueConditions[uniqueConditions.length - 1]}. `;
    }
    
    // Precipitation forecast
    const hasRain = next12Hours.some(h => h.weather[0]?.main === "Rain");
    const hasThunderstorm = next12Hours.some(h => h.weather[0]?.main === "Thunderstorm");
    
    if (hasThunderstorm) {
      analysis += `Thunderstorms are expected in the next 12 hours. `;
    } else if (hasRain) {
      analysis += `Rain is expected in the next 12 hours. `;
    }
  }
  
  // Safety recommendations based on danger assessment
  if (dangerAssessment && dangerAssessment.level !== 'safe') {
    analysis += `Based on current conditions, a ${dangerAssessment.level} weather alert is in effect. `;
    
    if (dangerAssessment.precautions && dangerAssessment.precautions.length > 0) {
      analysis += `It is recommended to ${dangerAssessment.precautions[0].toLowerCase()}. `;
    }
  }
  
  return analysis;
}

export default WeatherWidget;