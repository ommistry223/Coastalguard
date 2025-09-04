import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveMap = ({ threats, sensors, onMarkerClick }) => {
  const [mapLayers, setMapLayers] = useState({
    threats: true,
    sensors: true,
    weather: false,
    traffic: false
  });

  const toggleLayer = (layer) => {
    setMapLayers(prev => ({
      ...prev,
      [layer]: !prev?.[layer]
    }));
  };

  // Mock coordinates for demonstration
  const mapCenter = { lat: 25.7617, lng: -80.1918 }; // Miami coordinates

  return (
    <div className="relative h-full bg-muted rounded-lg overflow-hidden">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <div className="bg-card border border-border rounded-lg p-2 shadow-elevation-1">
          <div className="space-y-1">
            <Button
              variant={mapLayers?.threats ? 'default' : 'outline'}
              size="xs"
              onClick={() => toggleLayer('threats')}
              className="w-full justify-start"
            >
              <Icon name="AlertTriangle" size={14} />
              Threats
            </Button>
            <Button
              variant={mapLayers?.sensors ? 'default' : 'outline'}
              size="xs"
              onClick={() => toggleLayer('sensors')}
              className="w-full justify-start"
            >
              <Icon name="Radio" size={14} />
              Sensors
            </Button>
            <Button
              variant={mapLayers?.weather ? 'default' : 'outline'}
              size="xs"
              onClick={() => toggleLayer('weather')}
              className="w-full justify-start"
            >
              <Icon name="Cloud" size={14} />
              Weather
            </Button>
          </div>
        </div>
      </div>
      {/* Map Legend */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-1">
          <h4 className="text-sm font-medium text-foreground mb-2">Legend</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-destructive rounded-full"></div>
              <span className="text-muted-foreground">Critical</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-muted-foreground">High</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-muted-foreground">Moderate</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-muted-foreground">Normal</span>
            </div>
          </div>
        </div>
      </div>
      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className="bg-card border border-border rounded-lg shadow-elevation-1">
          <Button variant="ghost" size="icon" className="rounded-b-none border-b border-border">
            <Icon name="Plus" size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-t-none">
            <Icon name="Minus" size={16} />
          </Button>
        </div>
      </div>
      {/* Google Maps Iframe */}
      <iframe
        width="100%"
        height="100%"
        loading="lazy"
        title="Coastal Threat Monitoring Map"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=10&output=embed`}
        className="w-full h-full"
      />
      {/* Data Overlay Indicators */}
      <div className="absolute bottom-4 left-4 z-10">
        <div className="bg-card border border-border rounded-lg p-2 shadow-elevation-1">
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-muted-foreground">Live Data</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Wifi" size={12} className="text-success" />
              <span className="text-muted-foreground">{sensors?.filter(s => s?.status === 'online')?.length} Sensors</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="AlertTriangle" size={12} className="text-warning" />
              <span className="text-muted-foreground">{threats?.length} Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;