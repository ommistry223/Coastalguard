import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ThreatInfoPanel = ({ selectedThreat, onClose }) => {
  if (!selectedThreat) return null;

  const getThreatIcon = (type) => {
    switch (type) {
      case 'storm_surge': return 'Waves';
      case 'erosion': return 'Mountain';
      case 'pollution': return 'Droplets';
      case 'illegal_activity': return 'Eye';
      case 'algal_bloom': return 'Leaf';
      default: return 'AlertTriangle';
    }
  };

  const getThreatColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'moderate': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const mockThreatData = {
    id: selectedThreat?.id || 'threat-001',
    type: selectedThreat?.type || 'storm_surge',
    title: selectedThreat?.title || 'Storm Surge Warning',
    severity: selectedThreat?.severity || 'high',
    location: selectedThreat?.location || 'Coastal Zone A-7',
    coordinates: selectedThreat?.coordinates || '25.7617° N, 80.1918° W',
    description: selectedThreat?.description || `Elevated storm surge levels detected in coastal zone. Current surge height is 2.3 meters above normal tide levels with potential for further increase over the next 6 hours.`,
    detectedAt: selectedThreat?.detectedAt || '2025-09-01T09:15:00Z',
    lastUpdate: selectedThreat?.lastUpdate || '2025-09-01T09:45:00Z',
    affectedArea: selectedThreat?.affectedArea || '15.2 km²',
    estimatedPopulation: selectedThreat?.estimatedPopulation || '8,450',
    sensors: selectedThreat?.sensors || [
      { id: 'TG-001', name: 'Tide Gauge Alpha', status: 'active', reading: '2.3m surge' },
      { id: 'WS-003', name: 'Weather Station Charlie', status: 'active', reading: '45 mph winds' }
    ],
    recommendations: selectedThreat?.recommendations || [
      'Evacuate low-lying areas immediately',
      'Avoid coastal roads and bridges',
      'Monitor emergency broadcasts for updates',
      'Prepare emergency supplies for 72 hours'
    ]
  };

  return (
    <div className="absolute top-4 right-96 bg-card border border-border rounded-lg shadow-elevation-2 w-80 max-h-[calc(100vh-2rem)] overflow-y-auto">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name={getThreatIcon(mockThreatData?.type)} size={20} className="text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Threat Details</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <Icon name="X" size={16} />
        </Button>
      </div>
      <div className="p-4 space-y-4">
        {/* Threat Header */}
        <div>
          <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getThreatColor(mockThreatData?.severity)}`}>
            <Icon name="AlertTriangle" size={12} />
            <span className="uppercase">{mockThreatData?.severity}</span>
          </div>
          <h4 className="text-lg font-semibold text-foreground mt-2">{mockThreatData?.title}</h4>
          <p className="text-sm text-muted-foreground">{mockThreatData?.location}</p>
        </div>

        {/* Description */}
        <div>
          <h5 className="text-sm font-medium text-foreground mb-2">Description</h5>
          <p className="text-sm text-muted-foreground leading-relaxed">{mockThreatData?.description}</p>
        </div>

        {/* Key Information */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-muted rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Affected Area</p>
            <p className="text-sm font-medium text-foreground">{mockThreatData?.affectedArea}</p>
          </div>
          <div className="bg-muted rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Population at Risk</p>
            <p className="text-sm font-medium text-foreground">{mockThreatData?.estimatedPopulation}</p>
          </div>
        </div>

        {/* Timestamps */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Detected:</span>
            <span className="text-foreground">{new Date(mockThreatData.detectedAt)?.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Last Update:</span>
            <span className="text-foreground">{new Date(mockThreatData.lastUpdate)?.toLocaleString()}</span>
          </div>
        </div>

        {/* Active Sensors */}
        <div>
          <h5 className="text-sm font-medium text-foreground mb-2">Active Sensors</h5>
          <div className="space-y-2">
            {mockThreatData?.sensors?.map((sensor) => (
              <div key={sensor?.id} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-medium text-foreground">{sensor?.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{sensor?.reading}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <h5 className="text-sm font-medium text-foreground mb-2">Recommendations</h5>
          <ul className="space-y-1">
            {mockThreatData?.recommendations?.map((rec, index) => (
              <li key={index} className="flex items-start space-x-2 text-xs text-muted-foreground">
                <Icon name="ChevronRight" size={12} className="mt-0.5 flex-shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex space-x-2 pt-2 border-t border-border">
          <Button variant="destructive" size="sm" className="flex-1">
            <Icon name="AlertTriangle" size={14} />
            Create Alert
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Icon name="Share" size={14} />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ThreatInfoPanel;