import React from 'react';
import Icon from '../../../components/AppIcon';
import RealTimeSensorData from '../../../components/ui/RealTimeSensorData';

const SensorStatusIndicator = ({ sensor }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'offline': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getSensorIcon = (type) => {
    switch (type) {
      case 'Wave Height': return 'Wave';
      case 'Water Level': return 'Gauge';
      case 'Wind Speed': return 'Wind';
      case 'Water Quality': return 'TestTube';
      default: return 'Radio';
    }
  };

  return (
    <div className="border border-border rounded-lg p-3 hover:bg-muted/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-center">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(sensor?.status)} mr-3 mt-1`}></div>
          <div>
            <div className="flex items-center">
              <Icon name={getSensorIcon(sensor?.type)} size={16} className="text-muted-foreground mr-2" />
              <h4 className="font-medium text-foreground">{sensor?.name}</h4>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{sensor?.type}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="font-medium text-foreground">{sensor?.value} {sensor?.unit}</div>
          <div className="text-xs text-muted-foreground">{sensor?.lastUpdate}</div>
        </div>
      </div>
      
      {/* Real-time sensor data */}
      <div className="mt-3">
        <RealTimeSensorData sensorId={`sensor-${sensor?.id}`} />
      </div>
    </div>
  );
};

export default SensorStatusIndicator;