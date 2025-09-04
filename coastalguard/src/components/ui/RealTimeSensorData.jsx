import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import realtimeService from '../../services/realtimeService';

const RealTimeSensorData = ({ sensorId, className = '' }) => {
  const [sensorData, setSensorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    const fetchSensorData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await realtimeService.getSensorData(sensorId);
        setSensorData(data);
        setLastUpdate(new Date());
      } catch (err) {
        setError('Failed to fetch sensor data');
        console.error('Sensor data error:', err);
      } finally {
        setLoading(false);
      }
    };

    // Fetch initial data
    fetchSensorData();

    // Set up real-time updates
    const interval = setInterval(fetchSensorData, 5000); // Update every 5 seconds

    return () => {
      clearInterval(interval);
    };
  }, [sensorId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-green-500';
      case 'warning': return 'text-yellow-500';
      case 'offline': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'offline': return 'XCircle';
      default: return 'HelpCircle';
    }
  };

  if (loading && !sensorData) {
    return (
      <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
        <div className="flex items-center justify-center h-16">
          <Icon name="Loader" size={24} className="animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
        <div className="flex items-center text-destructive">
          <Icon name="AlertCircle" size={20} className="mr-2" />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-foreground">
          {sensorData?.id?.includes('tide') ? 'Tide Gauge' : 
           sensorData?.id?.includes('weather') ? 'Weather Station' : 
           sensorData?.id?.includes('quality') ? 'Water Quality' : 
           'Sensor'} Data
        </h3>
        <div className="flex items-center">
          <Icon 
            name={getStatusIcon(sensorData?.status)} 
            size={16} 
            className={getStatusColor(sensorData?.status)} 
          />
          <span className={`ml-1 text-xs ${getStatusColor(sensorData?.status)}`}>
            {sensorData?.status?.charAt(0)?.toUpperCase() + sensorData?.status?.slice(1)}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Current Reading:</span>
          <span className="font-medium text-foreground">
            {sensorData?.value} {sensorData?.unit}
          </span>
        </div>

        {sensorData?.id?.includes('weather') && (
          <>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Temperature:</span>
              <span className="font-medium text-foreground">
                {Math.round(sensorData?.value * 0.8 + 32)}°F
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Humidity:</span>
              <span className="font-medium text-foreground">
                {Math.round(sensorData?.value * 0.3)}%
              </span>
            </div>
          </>
        )}

        {sensorData?.id?.includes('tide') && (
          <>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Trend:</span>
              <span className="font-medium text-foreground">
                {sensorData?.value > 50 ? 'Rising' : 'Falling'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Prediction:</span>
              <span className="font-medium text-foreground">
                {sensorData?.value > 70 ? 'High Tide' : 'Low Tide'}
              </span>
            </div>
          </>
        )}

        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Last Update:</span>
            <span>
              {lastUpdate ? lastUpdate?.toLocaleTimeString() : 'N/A'}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
            <span>Next Update:</span>
            <span>
              {lastUpdate ? new Date(lastUpdate.getTime() + 5000)?.toLocaleTimeString() : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      {/* Progress bar for real-time updates */}
      <div className="mt-3 pt-2 border-t border-border">
        <div className="w-full bg-muted rounded-full h-1">
          <div 
            className="bg-primary h-1 rounded-full animate-pulse"
            style={{ width: '100%' }}
          ></div>
        </div>
        <div className="text-xs text-muted-foreground text-center mt-1">
          Real-time data stream
        </div>
      </div>
    </div>
  );
};

export default RealTimeSensorData;