import axios from 'axios';
import alertService from './alertService';

// Weather API service using OpenWeatherMap
class RealtimeService {
  constructor() {
    // Using environment variables for API keys
    this.WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '403d360f8370be0a8ffc7deda060f964';
    this.WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';
    this.ALERT_API_BASE = 'https://coastal-alert-api.example.com'; // Placeholder for alert service
  }

  // Get current weather for a location
  async getCurrentWeather(lat, lon) {
    try {
      console.log(`Fetching weather data for ${lat},${lon} with API key: ${this.WEATHER_API_KEY.substring(0, 5)}...`);
      const response = await axios.get(`${this.WEATHER_API_BASE}/weather`, {
        params: {
          lat,
          lon,
          appid: this.WEATHER_API_KEY,
          units: 'imperial'
        }
      });
      return this.transformWeatherData(response.data);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      // Return mock data as fallback
      return this.getMockWeatherData(lat, lon);
    }
  }

  // Get weather forecast for a location
  async getWeatherForecast(lat, lon) {
    try {
      const response = await axios.get(`${this.WEATHER_API_BASE}/forecast`, {
        params: {
          lat,
          lon,
          appid: this.WEATHER_API_KEY,
          units: 'imperial'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching weather forecast:', error);
      // Return mock data as fallback
      return this.getMockForecastData(lat, lon);
    }
  }

  // Get user's current location
  getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          });
        },
        (error) => {
          console.warn('Geolocation error:', error.message);
          // Fall back to default location (Miami)
          resolve({ lat: 25.7617, lng: -80.1918, accuracy: 5000 });
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    });
  }

  // Watch user's location for real-time updates
  watchLocation(callback) {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by this browser.');
      return null;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        callback({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp
        });
      },
      (error) => {
        console.error('Error watching location:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 5000
      }
    );

    return watchId;
  }

  // Stop watching location
  clearLocationWatch(watchId) {
    if (watchId && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId);
    }
  }

  // Connect to alert service
  connectAlerts() {
    return alertService.connect();
  }

  // Send alert to other users
  async sendAlert(alertData) {
    try {
      // Send through alert service
      alertService.sendAlert(alertData);
      
      // Simulate API call
      const response = await new Promise(resolve => {
        setTimeout(() => {
          resolve({ success: true, id: Date.now() });
        }, 500);
      });
      
      return response;
    } catch (error) {
      console.error('Error sending alert:', error);
      throw error;
    }
  }

  // Subscribe to real-time alerts
  subscribeToAlerts(listener) {
    alertService.subscribe(listener);
  }

  // Unsubscribe from real-time alerts
  unsubscribeFromAlerts(listener) {
    alertService.unsubscribe(listener);
  }

  // Get alert service status
  getAlertServiceStatus() {
    return alertService.getStatus();
  }

  // Transform weather API data to match our component expectations
  transformWeatherData(apiData) {
    return {
      temperature: Math.round(apiData.main.temp),
      condition: apiData.weather[0].main,
      windSpeed: Math.round(apiData.wind.speed),
      windDirection: apiData.wind.deg || 0,
      humidity: apiData.main.humidity,
      pressure: apiData.main.pressure,
      visibility: Math.round(apiData.visibility / 1609.34), // Convert meters to miles
      uvIndex: this.calculateUVIndex(apiData.main.temp, apiData.clouds?.all || 0, apiData.dt),
      feelsLike: Math.round(apiData.main.feels_like),
      dewPoint: this.calculateDewPoint(apiData.main.temp, apiData.main.humidity),
      lastUpdate: new Date().toLocaleTimeString()
    };
  }

  // Calculate UV index based on time, temperature and cloud coverage
  calculateUVIndex(temperature, cloudCover, timestamp) {
    // This is a simplified calculation - in a real app you'd use a UV API
    const date = new Date(timestamp * 1000);
    const hour = date.getHours();
    
    // Base UV level based on time of day (highest at noon)
    let baseUV = 0;
    if (hour >= 10 && hour <= 14) {
      baseUV = 10;
    } else if (hour >= 8 && hour <= 16) {
      baseUV = 7;
    } else if (hour >= 6 && hour <= 18) {
      baseUV = 4;
    } else {
      baseUV = 1;
    }
    
    // Adjust for temperature (higher temp often correlates with higher UV)
    let tempFactor = 1.0;
    if (temperature > 90) tempFactor = 1.2;
    else if (temperature > 80) tempFactor = 1.1;
    
    // Adjust for cloud cover (clouds block UV)
    let cloudFactor = 1.0 - (cloudCover / 100) * 0.7;
    
    // Calculate final UV index
    let uvIndex = Math.round(baseUV * tempFactor * cloudFactor);
    
    // Ensure within bounds (0-11)
    return Math.min(Math.max(uvIndex, 0), 11);
  }

  // Calculate dew point based on temperature and humidity
  calculateDewPoint(temperature, humidity) {
    // Magnus formula for dew point calculation
    const a = 17.27;
    const b = 237.7;
    
    const alpha = ((a * temperature) / (b + temperature)) + Math.log(humidity / 100.0);
    const dewPoint = (b * alpha) / (a - alpha);
    
    return Math.round(dewPoint);
  }

  // Mock weather data for fallback - now with more realistic location-based values
  getMockWeatherData(lat, lon) {
    // Vary weather based on location to make it more realistic
    const isCoastal = this.isCoastalLocation(lat, lon);
    const isTropical = this.isTropicalLocation(lat, lon);
    
    // Base temperature on latitude (equator is hotter)
    let baseTemp = 75;
    if (Math.abs(lat) < 23.5) baseTemp = 85; // Tropical
    else if (Math.abs(lat) < 40) baseTemp = 75; // Temperate
    else baseTemp = 60; // Northern/Southern
    
    // Coastal areas tend to have more moderate temperatures
    if (isCoastal) baseTemp = Math.round((baseTemp + 70) / 2);
    
    // Generate semi-realistic data based on location
    return {
      temperature: baseTemp + Math.round(Math.random() * 10 - 5),
      condition: isTropical ? 
        ["Sunny", "Partly Cloudy", "Thunderstorm"][Math.floor(Math.random() * 3)] : 
        isCoastal ? 
          ["Cloudy", "Partly Cloudy", "Windy", "Rainy"][Math.floor(Math.random() * 4)] :
          ["Sunny", "Cloudy", "Clear"][Math.floor(Math.random() * 3)],
      windSpeed: isCoastal ? 10 + Math.round(Math.random() * 20) : 5 + Math.round(Math.random() * 10),
      windDirection: Math.round(Math.random() * 360),
      humidity: isTropical ? 70 + Math.round(Math.random() * 20) : 50 + Math.round(Math.random() * 30),
      pressure: 1010 + Math.round(Math.random() * 20 - 10),
      visibility: 8 + Math.round(Math.random() * 4),
      uvIndex: isTropical ? 8 + Math.round(Math.random() * 3) : 4 + Math.round(Math.random() * 4),
      feelsLike: baseTemp + Math.round(Math.random() * 12 - 5),
      dewPoint: isTropical ? 70 + Math.round(Math.random() * 10 - 5) : 50 + Math.round(Math.random() * 15 - 5),
      lastUpdate: new Date().toLocaleTimeString()
    };
  }

  // Check if a location is coastal (simplified for demo)
  isCoastalLocation(lat, lon) {
    const coastalPoints = [
      { lat: 25.7617, lon: -80.1918 }, // Miami
      { lat: 34.0522, lon: -118.2437 }, // Los Angeles
      { lat: 40.7128, lon: -74.0060 }, // New York
      { lat: 41.8781, lon: -87.6298 }, // Chicago (Great Lakes)
      { lat: 29.7604, lon: -95.3698 }, // Houston
      { lat: 32.7157, lon: -117.1611 }, // San Diego
      { lat: 37.7749, lon: -122.4194 }, // San Francisco
      { lat: 47.6062, lon: -122.3321 }, // Seattle
      { lat: 36.1699, lon: -115.1398 }, // Las Vegas
      { lat: 39.9526, lon: -75.1652 }, // Philadelphia
      { lat: 51.5074, lon: -0.1278 }, // London
      { lat: 48.8566, lon: 2.3522 }, // Paris
      { lat: 52.5200, lon: 13.4050 }, // Berlin
      { lat: 55.7558, lon: 37.6173 }, // Moscow
    ];
    
    // Check if the provided location is within 50km of any coastal point
    for (const point of coastalPoints) {
      const distance = this.calculateDistance(lat, lon, point.lat, point.lon);
      if (distance < 50) return true;
    }
    
    return false;
  }

  // Check if a location is tropical (between 23.5°N and 23.5°S)
  isTropicalLocation(lat) {
    return Math.abs(lat) < 23.5;
  }

  // Calculate distance between two coordinates using Haversine formula
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
    const distance = R * c;
    return distance;
  }

  // Convert degrees to radians
  deg2rad(deg) {
    return deg * (Math.PI / 180);
  }

  // Mock forecast data with realistic trends based on current conditions
  getMockForecastData(lat, lon) {
    const currentWeather = this.getMockWeatherData(lat, lon);
    const isCoastal = this.isCoastalLocation(lat, lon);
    const isTropical = this.isTropicalLocation(lat);
    
    // Generate forecast list (24 hours, 3-hour intervals = 8 periods)
    const list = [];
    for (let i = 0; i < 8; i++) {
      const hourOffset = i * 3;
      const timestamp = Math.floor(Date.now() / 1000) + hourOffset * 3600;
      
      // Temperature fluctuation throughout the day
      let tempVariation = 0;
      if (hourOffset < 9) {
        // Morning: temperature rises
        tempVariation = hourOffset;
      } else if (hourOffset < 15) {
        // Afternoon: peak temperature
        tempVariation = 10 - (hourOffset - 9);
      } else {
        // Evening: temperature drops
        tempVariation = 4 - (hourOffset - 15);
      }
      
      // Weather conditions change probability
      const random = Math.random();
      let weatherCondition = currentWeather.condition;
      
      if (isCoastal && random > 0.7) {
        // Coastal areas have more variable weather
        weatherCondition = ["Cloudy", "Partly Cloudy", "Rainy", "Windy"][Math.floor(Math.random() * 4)];
      } else if (isTropical && random > 0.8) {
        // Tropical areas have afternoon thunderstorms
        if (hourOffset > 12 && hourOffset < 18) {
          weatherCondition = "Thunderstorm";
        }
      } else if (random > 0.9) {
        // Random weather changes
        weatherCondition = ["Sunny", "Cloudy", "Clear", "Rainy"][Math.floor(Math.random() * 4)];
      }
      
      // Wind tends to pick up in the afternoon
      const windVariation = hourOffset > 9 && hourOffset < 18 ? 5 : 0;
      
      list.push({
        dt: timestamp,
        main: {
          temp: currentWeather.temperature + tempVariation,
          feels_like: currentWeather.feelsLike + tempVariation,
          pressure: currentWeather.pressure + Math.round(Math.random() * 4 - 2),
          humidity: currentWeather.humidity + Math.round(Math.random() * 10 - 5),
        },
        weather: [
          {
            main: weatherCondition,
            description: weatherCondition.toLowerCase(),
            icon: "01d" // Not used in our app
          }
        ],
        wind: {
          speed: currentWeather.windSpeed + Math.round(Math.random() * 8 - 4) + windVariation,
          deg: currentWeather.windDirection + Math.round(Math.random() * 20 - 10)
        },
        visibility: currentWeather.visibility * 1609.34, // Convert back to meters
        pop: Math.random(), // Probability of precipitation
        dt_txt: new Date(timestamp * 1000).toISOString()
      });
    }
    
    return {
      list,
      city: {
        name: "Current Location",
        coord: { lat, lon },
        country: "US", // Default
        timezone: 0 // Not used in our app
      }
    };
  }

  // Get real-time sensor data
  async getSensorData(sensorId) {
    try {
      // In a real app, this would fetch from a sensor network API
      console.log('Fetching sensor data for:', sensorId);
      
      // Generate more realistic sensor data based on sensor type
      const sensorType = this.getSensorTypeFromId(sensorId);
      const sensorLocation = this.getSensorLocationFromId(sensorId);
      
      // If we have a location, get weather data to correlate with sensor readings
      let weatherData = null;
      if (sensorLocation) {
        try {
          weatherData = await this.getCurrentWeather(sensorLocation.lat, sensorLocation.lng);
        } catch (e) {
          console.warn('Could not get weather data for sensor location');
        }
      }
      
      // Generate appropriate sensor value based on type and weather
      const sensorValue = this.generateSensorValue(sensorType, weatherData);
      
      // Status is weather-dependent for some sensors
      let status = Math.random() > 0.1 ? 'online' : 'offline';
      
      // Water quality and tide sensors might show warnings based on weather
      if (sensorType === 'water_quality' && weatherData && weatherData.humidity > 80) {
        status = 'warning';
      } else if (sensorType === 'tide_gauge' && weatherData && weatherData.windSpeed > 25) {
        status = 'warning';
      }
      
      return {
        id: sensorId,
        type: sensorType,
        value: sensorValue.value,
        unit: sensorValue.unit,
        status: status,
        location: sensorLocation || { lat: 25.7617, lng: -80.1918 },
        lastUpdate: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching sensor data:', error);
      throw error;
    }
  }
  
  // Get sensor type from ID
  getSensorTypeFromId(sensorId) {
    if (sensorId.includes('tide')) return 'tide_gauge';
    if (sensorId.includes('weather')) return 'weather_station';
    if (sensorId.includes('quality') || sensorId.includes('water')) return 'water_quality';
    if (sensorId.includes('camera')) return 'camera';
    
    // Extract type from sensor ID using pattern matching
    const matches = sensorId.match(/sensor-(\d+)/);
    if (matches && matches[1]) {
      const sensorNumber = parseInt(matches[1]);
      const types = ['tide_gauge', 'weather_station', 'water_quality', 'camera'];
      return types[sensorNumber % types.length];
    }
    
    return 'generic';
  }
  
  // Get sensor location from ID
  getSensorLocationFromId(sensorId) {
    // In a real app, this would come from a database
    const sensorLocations = {
      'sensor-001': { lat: 25.7700, lng: -80.1800 },
      'sensor-002': { lat: 25.7500, lng: -80.1500 },
      'sensor-003': { lat: 25.7800, lng: -80.2000 },
      'sensor-004': { lat: 25.7600, lng: -80.1900 }
    };
    
    return sensorLocations[sensorId];
  }
  
  // Generate appropriate sensor value based on type and weather
  generateSensorValue(sensorType, weatherData) {
    switch(sensorType) {
      case 'tide_gauge':
        // Base tide level is random, but influenced by weather if available
        let tideBase = 2 + Math.random() * 4;
        
        // If we have weather data, adjust based on conditions
        if (weatherData) {
          // Wind affects tide levels
          if (weatherData.windSpeed > 25) {
            tideBase += weatherData.windSpeed * 0.1;
          }
          
          // Pressure affects tide levels (inverse relationship)
          if (weatherData.pressure < 1000) {
            tideBase += (1000 - weatherData.pressure) * 0.05;
          }
        }
        
        return {
          value: tideBase.toFixed(2),
          unit: 'ft'
        };
        
      case 'weather_station':
        // Base on actual weather data if available, otherwise random
        if (weatherData) {
          return {
            value: weatherData.windSpeed.toString(),
            unit: 'mph'
          };
        }
        return {
          value: (5 + Math.random() * 30).toFixed(1),
          unit: 'mph'
        };
        
      case 'water_quality':
        // pH level (normal is 7-8.5 for seawater)
        let ph = 7.5 + Math.random() * 1.5 - 0.5;
        
        // If we have weather data, adjust based on conditions
        if (weatherData) {
          // Heavy rain can affect pH levels
          if (weatherData.humidity > 80) {
            ph -= Math.random() * 0.5;
          }
        }
        
        return {
          value: ph.toFixed(1),
          unit: 'pH'
        };
        
      case 'camera':
        // Camera doesn't have numeric values
        return {
          value: 'Active',
          unit: ''
        };
        
      default:
        return {
          value: (Math.random() * 100).toFixed(2),
          unit: 'units'
        };
    }
  }
}

export default new RealtimeService();