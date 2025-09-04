import React from 'react';
import Icon from '../../../components/AppIcon';

const MapLegend = ({ isVisible, onToggle }) => {
  const legendItems = [
    {
      category: 'Threat Levels',
      items: [
        { color: 'bg-red-500', label: 'Critical', description: 'Immediate danger' },
        { color: 'bg-orange-500', label: 'High', description: 'Elevated risk' },
        { color: 'bg-yellow-500', label: 'Moderate', description: 'Caution advised' },
        { color: 'bg-green-500', label: 'Safe', description: 'Normal conditions' }
      ]
    },
    {
      category: 'Sensors',
      items: [
        { icon: 'Waves', color: 'text-blue-600', label: 'Tide Gauge', description: 'Sea level monitoring' },
        { icon: 'Wind', color: 'text-gray-600', label: 'Weather Station', description: 'Meteorological data' },
        { icon: 'Droplets', color: 'text-cyan-600', label: 'Water Quality', description: 'Pollution monitoring' },
        { icon: 'Camera', color: 'text-purple-600', label: 'Surveillance', description: 'Visual monitoring' }
      ]
    },
    {
      category: 'Emergency Assets',
      items: [
        { icon: 'Shield', color: 'text-red-600', label: 'Emergency Teams', description: 'Response units' },
        { icon: 'Home', color: 'text-blue-600', label: 'Shelters', description: 'Evacuation centers' },
        { icon: 'Route', color: 'text-green-600', label: 'Evacuation Routes', description: 'Safe passages' },
        { icon: 'Anchor', color: 'text-indigo-600', label: 'Marine Assets', description: 'Coast guard vessels' }
      ]
    }
  ];

  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-2 shadow-elevation-2 hover:shadow-elevation-1 transition-all duration-200"
        title="Show Legend"
      >
        <Icon name="Info" size={20} />
      </button>
    );
  }

  return (
    <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg shadow-elevation-2 max-w-xs">
      <div className="flex items-center justify-between p-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Map Legend</h3>
        <button
          onClick={onToggle}
          className="text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <Icon name="X" size={16} />
        </button>
      </div>
      <div className="p-3 space-y-4 max-h-96 overflow-y-auto">
        {legendItems?.map((category) => (
          <div key={category?.category}>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              {category?.category}
            </h4>
            <div className="space-y-2">
              {category?.items?.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  {item?.color && item?.color?.startsWith('bg-') ? (
                    <div className={`w-3 h-3 rounded-full ${item?.color}`}></div>
                  ) : (
                    <Icon name={item?.icon} size={14} className={item?.color} />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground">{item?.label}</p>
                    <p className="text-xs text-muted-foreground">{item?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapLegend;