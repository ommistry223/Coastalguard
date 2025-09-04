import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const InteractiveMap = () => {
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeframe, setCurrentTimeframe] = useState('2024-08');
  const [selectedLayers, setSelectedLayers] = useState(['incidents', 'sensors']);

  const speedOptions = [
    { value: 0.5, label: '0.5x Speed' },
    { value: 1, label: '1x Speed' },
    { value: 2, label: '2x Speed' },
    { value: 4, label: '4x Speed' }
  ];

  const layerOptions = [
    { value: 'incidents', label: 'Historical Incidents' },
    { value: 'sensors', label: 'Sensor Locations' },
    { value: 'threat_zones', label: 'Threat Zones' },
    { value: 'evacuation_routes', label: 'Evacuation Routes' },
    { value: 'infrastructure', label: 'Critical Infrastructure' },
    { value: 'population_density', label: 'Population Density' }
  ];

  // Mock incident locations for demonstration
  const mockIncidents = [
    { id: 1, lat: 40.7128, lng: -74.0060, type: 'Storm Surge', severity: 'High', date: '2024-08-28' },
    { id: 2, lat: 40.7589, lng: -73.9851, type: 'Coastal Erosion', severity: 'Medium', date: '2024-08-25' },
    { id: 3, lat: 40.6892, lng: -74.0445, type: 'Algal Bloom', severity: 'Critical', date: '2024-08-22' },
    { id: 4, lat: 40.7282, lng: -74.0776, type: 'Sea Level Rise', severity: 'Low', date: '2024-08-20' },
    { id: 5, lat: 40.7505, lng: -73.9934, type: 'Pollution Spike', severity: 'High', date: '2024-08-18' }
  ];

  const timeframeOptions = [
    { value: '2024-08', label: 'August 2024' },
    { value: '2024-07', label: 'July 2024' },
    { value: '2024-06', label: 'June 2024' },
    { value: '2024-05', label: 'May 2024' },
    { value: '2024-04', label: 'April 2024' },
    { value: '2024-03', label: 'March 2024' }
  ];

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLayerToggle = (layerValue) => {
    setSelectedLayers(prev => 
      prev?.includes(layerValue)
        ? prev?.filter(layer => layer !== layerValue)
        : [...prev, layerValue]
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Map Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="mb-4 lg:mb-0">
          <h3 className="text-xl font-semibold text-foreground mb-2">Historical Incident Map</h3>
          <p className="text-sm text-muted-foreground">
            Interactive visualization of coastal threats with temporal playback controls
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Select
            placeholder="Select timeframe"
            options={timeframeOptions}
            value={currentTimeframe}
            onChange={setCurrentTimeframe}
            className="w-40"
          />
          <Button variant="outline" size="sm" iconName="Layers">
            Layers
          </Button>
          <Button variant="outline" size="sm" iconName="Maximize2">
            Fullscreen
          </Button>
        </div>
      </div>
      {/* Map Container */}
      <div className="relative bg-muted/30 rounded-lg overflow-hidden mb-4" style={{ height: '500px' }}>
        {/* Google Maps Iframe */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Historical Coastal Threats Map"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=40.7128,-74.0060&z=11&output=embed"
          className="border-0"
        />
        
        {/* Map Overlay Controls */}
        <div className="absolute top-4 left-4 bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <h4 className="text-sm font-medium text-foreground mb-2">Map Layers</h4>
          <div className="space-y-2">
            {layerOptions?.map((layer) => (
              <label key={layer?.value} className="flex items-center space-x-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedLayers?.includes(layer?.value)}
                  onChange={() => handleLayerToggle(layer?.value)}
                  className="rounded border-border"
                />
                <span className="text-foreground">{layer?.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="absolute top-4 right-4 bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <h4 className="text-sm font-medium text-foreground mb-2">Threat Severity</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-destructive rounded-full"></div>
              <span className="text-xs text-foreground">Critical</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-xs text-foreground">High</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-xs text-foreground">Medium</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-xs text-foreground">Low</span>
            </div>
          </div>
        </div>

        {/* Incident Details Popup (Mock) */}
        <div className="absolute bottom-4 left-4 bg-popover border border-border rounded-lg p-3 shadow-elevation-2 max-w-xs">
          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-destructive rounded-full mt-1 flex-shrink-0"></div>
            <div>
              <h4 className="text-sm font-medium text-foreground">Major Algal Bloom Event</h4>
              <p className="text-xs text-muted-foreground mb-2">August 22, 2024 - South Coast Marina</p>
              <p className="text-xs text-foreground">
                Extensive algal bloom affecting 28.5 km² of coastal area with significant marine life impact.
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-destructive font-medium">Critical Severity</span>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Temporal Playback Controls */}
      <div className="bg-muted/50 rounded-lg p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Playback Controls */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={togglePlayback}
              className="flex-shrink-0"
            >
              <Icon name={isPlaying ? 'Pause' : 'Play'} size={16} />
            </Button>
            
            <Button variant="ghost" size="icon">
              <Icon name="SkipBack" size={16} />
            </Button>
            
            <Button variant="ghost" size="icon">
              <Icon name="SkipForward" size={16} />
            </Button>
            
            <Select
              options={speedOptions}
              value={playbackSpeed}
              onChange={setPlaybackSpeed}
              className="w-32"
            />
          </div>

          {/* Timeline Slider */}
          <div className="flex-1 lg:mx-6">
            <div className="flex items-center space-x-3">
              <span className="text-xs text-muted-foreground whitespace-nowrap">Jan 2024</span>
              <div className="flex-1 relative">
                <div className="w-full h-2 bg-muted rounded-full">
                  <div className="h-2 bg-primary rounded-full transition-all duration-300" style={{ width: '67%' }}></div>
                </div>
                <div className="absolute top-0 left-2/3 w-4 h-4 bg-primary rounded-full -mt-1 cursor-pointer shadow-sm"></div>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">Sep 2024</span>
            </div>
            <div className="text-center mt-2">
              <span className="text-sm font-medium text-foreground">August 2024</span>
            </div>
          </div>

          {/* Statistics */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="text-center">
              <div className="font-medium text-foreground">127</div>
              <div className="text-xs text-muted-foreground">Incidents</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-destructive">12</div>
              <div className="text-xs text-muted-foreground">Critical</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-success">98%</div>
              <div className="text-xs text-muted-foreground">Resolved</div>
            </div>
          </div>
        </div>
      </div>
      {/* Map Actions */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
        <Button variant="outline" size="sm" iconName="Camera">
          Screenshot
        </Button>
        <Button variant="outline" size="sm" iconName="Download">
          Export Data
        </Button>
        <Button variant="outline" size="sm" iconName="Share">
          Share Map
        </Button>
        <Button variant="ghost" size="sm" iconName="Settings">
          Map Settings
        </Button>
      </div>
    </div>
  );
};

export default InteractiveMap;