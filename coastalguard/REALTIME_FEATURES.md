# CoastalGuard Real-time Features

This document outlines the enhanced real-time features added to the CoastalGuard application.

## Features Implemented

### 1. Real-time Weather Data
- Live weather conditions for user's current location
- Automatic location detection using browser geolocation
- Manual location search for any coastal area
- Refresh capabilities for up-to-date information

### 2. Real-time Alert System
- WebSocket-based alert distribution
- Real-time alert notifications in the header
- Ability to send alerts to all connected users
- Alert severity indicators (low, moderate, high, critical)

### 3. Interactive Threat Map
- Google Maps integration for accurate geographic visualization
- Real-time user location tracking
- Location search functionality for any coastal area
- Interactive threat and sensor markers

### 4. Real-time Sensor Data
- Live sensor readings with automatic updates
- Sensor status indicators (online, warning, offline)
- Real-time data streaming visualization
- Support for multiple sensor types (tide gauges, weather stations, water quality monitors)

### 5. Location Services
- Automatic geolocation detection
- Manual location search with coastal area suggestions
- Map centering based on user or searched location

## Technical Implementation

### Services
- `realtimeService.js`: Main service for weather, location, and alert functionality
- `alertService.js`: WebSocket-based alert distribution system

### Components
- `RealTimeAlertsPanel.jsx`: Header notification panel for real-time alerts
- `RealTimeAlertForm.jsx`: Form for sending real-time alerts
- `RealTimeSensorData.jsx`: Component for displaying live sensor readings
- `LocationSearch.jsx`: Location search with suggestions

### APIs Used
- OpenWeatherMap API for weather data
- Google Maps API for interactive mapping
- Browser Geolocation API for user location detection

## Setup Instructions

### Environment Variables
Create a `.env` file in the project root with the following variables:

```
VITE_WEATHER_API_KEY=your_openweathermap_api_key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### API Keys
1. **OpenWeatherMap**: Sign up at [https://openweathermap.org/api](https://openweathermap.org/api)
2. **Google Maps**: Get an API key at [https://developers.google.com/maps/documentation/javascript/get-api-key](https://developers.google.com/maps/documentation/javascript/get-api-key)

## Usage

### Real-time Weather
The dashboard automatically detects your location and displays current weather conditions. You can also search for any coastal location using the search bar on the Interactive Threat Map.

### Sending Alerts
1. Navigate to the Alert Management Center
2. Click "Send Real-time Alert"
3. Fill in the alert details
4. Click "Send Alert"

### Viewing Alerts
Real-time alerts appear in the notification panel in the header. Unread alerts are indicated with a badge counter.

### Interactive Map
The map automatically centers on your location. You can search for other coastal areas using the location search bar.

## Future Enhancements

### Planned Features
1. Integration with actual sensor networks
2. Advanced alert filtering and routing
3. Historical data comparison
4. Mobile app with push notifications
5. Integration with emergency response systems

### Scalability Considerations
1. Load balancing for WebSocket connections
2. Database optimization for sensor data storage
3. Caching strategies for improved performance
4. Geographic load distribution

## Troubleshooting

### Common Issues
1. **Location not detected**: Ensure browser location services are enabled
2. **Weather data not loading**: Check API key configuration
3. **Map not loading**: Verify Google Maps API key
4. **Alerts not sending**: Check WebSocket connection status

### Browser Requirements
- Modern browser with JavaScript enabled
- Geolocation support for location features
- WebSocket support for real-time alerts

## Contributing

To contribute to the real-time features:
1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Submit a pull request

Please ensure all new features maintain the real-time nature of the application and follow the existing code patterns.