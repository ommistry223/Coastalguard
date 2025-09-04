import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LayerControls = ({ isVisible, onToggle, activeLayers, onLayerToggle }) => {
  const [expandedCategories, setExpandedCategories] = useState(['threats', 'sensors']);

  const layerCategories = [
    {
      id: 'threats',
      name: 'Threat Layers',
      icon: 'AlertTriangle',
      layers: [
        { id: 'storm_surge', name: 'Storm Surge', icon: 'Waves', color: 'text-blue-600', enabled: true },
        { id: 'erosion', name: 'Coastal Erosion', icon: 'Mountain', color: 'text-orange-600', enabled: true },
        { id: 'pollution', name: 'Pollution Zones', icon: 'Droplets', color: 'text-red-600', enabled: false },
        { id: 'illegal_activity', name: 'Illegal Activity', icon: 'Eye', color: 'text-purple-600', enabled: false },
        { id: 'algal_bloom', name: 'Algal Blooms', icon: 'Leaf', color: 'text-green-600', enabled: true }
      ]
    },
    {
      id: 'sensors',
      name: 'Sensor Networks',
      icon: 'Radio',
      layers: [
        { id: 'tide_gauges', name: 'Tide Gauges', icon: 'Gauge', color: 'text-blue-500', enabled: true },
        { id: 'weather_stations', name: 'Weather Stations', icon: 'Cloud', color: 'text-gray-500', enabled: true },
        { id: 'water_quality', name: 'Water Quality', icon: 'TestTube', color: 'text-cyan-500', enabled: false },
        { id: 'cameras', name: 'Surveillance Cameras', icon: 'Camera', color: 'text-indigo-500', enabled: false }
      ]
    },
    {
      id: 'emergency',
      name: 'Emergency Response',
      icon: 'Shield',
      layers: [
        { id: 'response_teams', name: 'Response Teams', icon: 'Users', color: 'text-red-500', enabled: true },
        { id: 'shelters', name: 'Emergency Shelters', icon: 'Home', color: 'text-blue-500', enabled: true },
        { id: 'evacuation_routes', name: 'Evacuation Routes', icon: 'Route', color: 'text-green-500', enabled: false },
        { id: 'marine_assets', name: 'Marine Assets', icon: 'Anchor', color: 'text-indigo-500', enabled: false }
      ]
    }
  ];

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => 
      prev?.includes(categoryId) 
        ? prev?.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="absolute top-4 left-4 bg-card border border-border rounded-lg p-2 shadow-elevation-2 hover:shadow-elevation-1 transition-all duration-200"
        title="Show Layer Controls"
      >
        <Icon name="Layers" size={20} />
      </button>
    );
  }

  return (
    <div className="absolute top-4 left-4 bg-card border border-border rounded-lg shadow-elevation-2 w-80">
      <div className="flex items-center justify-between p-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Map Layers</h3>
        <button
          onClick={onToggle}
          className="text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <Icon name="X" size={16} />
        </button>
      </div>
      <div className="p-3 space-y-3 max-h-96 overflow-y-auto">
        {layerCategories?.map((category) => (
          <div key={category?.id} className="border border-border rounded-lg">
            <button
              onClick={() => toggleCategory(category?.id)}
              className="w-full flex items-center justify-between p-3 text-left hover:bg-muted transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <Icon name={category?.icon} size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{category?.name}</span>
              </div>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className={`text-muted-foreground transition-transform duration-200 ${
                  expandedCategories?.includes(category?.id) ? 'rotate-180' : ''
                }`}
              />
            </button>
            
            {expandedCategories?.includes(category?.id) && (
              <div className="px-3 pb-3 space-y-2">
                {category?.layers?.map((layer) => (
                  <div key={layer?.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon name={layer?.icon} size={14} className={layer?.color} />
                      <span className="text-xs text-foreground">{layer?.name}</span>
                    </div>
                    <Button
                      variant={layer?.enabled ? "default" : "outline"}
                      size="xs"
                      onClick={() => onLayerToggle(layer?.id)}
                    >
                      {layer?.enabled ? 'ON' : 'OFF'}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LayerControls;