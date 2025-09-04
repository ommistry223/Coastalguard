import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertPreviewPanel = ({ currentAlert, onSendAlert, onUpdateTargeting }) => {
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [estimatedPopulation, setEstimatedPopulation] = useState(0);
  const [showMapSelector, setShowMapSelector] = useState(false);

  const mockGeographicAreas = [
    { id: 'coastal_north', name: 'North Coastal District', population: 45000, coordinates: [40.7128, -74.0060] },
    { id: 'coastal_south', name: 'South Coastal District', population: 32000, coordinates: [40.6892, -74.0445] },
    { id: 'harbor_area', name: 'Harbor Industrial Area', population: 8500, coordinates: [40.7282, -74.0776] },
    { id: 'fishing_villages', name: 'Traditional Fishing Villages', population: 12000, coordinates: [40.7589, -73.9851] },
    { id: 'tourist_beaches', name: 'Tourist Beach Areas', population: 25000, coordinates: [40.7505, -73.9934] }
  ];

  const channelPreviews = {
    sms: {
      name: 'SMS',
      icon: 'MessageSquare',
      format: (alert) => `ALERT: ${alert?.title}\n\n${alert?.customMessage}\n\nCoastalGuard Emergency System`
    },
    push: {
      name: 'Push Notification',
      icon: 'Bell',
      format: (alert) => ({
        title: `🚨 ${alert?.title}`,
        body: alert?.customMessage,
        badge: 'CoastalGuard'
      })
    },
    web: {
      name: 'Web Alert',
      icon: 'Globe',
      format: (alert) => ({
        banner: alert?.title,
        message: alert?.customMessage,
        severity: alert?.severity
      })
    },
    broadcast: {
      name: 'Community Broadcasting',
      icon: 'Radio',
      format: (alert) => `This is an emergency broadcast from CoastalGuard. ${alert?.title}. ${alert?.customMessage}. Please take immediate action as advised.`
    }
  };

  const handleAreaToggle = (areaId) => {
    const newSelectedAreas = selectedAreas?.includes(areaId)
      ? selectedAreas?.filter(id => id !== areaId)
      : [...selectedAreas, areaId];
    
    setSelectedAreas(newSelectedAreas);
    
    const newPopulation = newSelectedAreas?.reduce((total, id) => {
      const area = mockGeographicAreas?.find(a => a?.id === id);
      return total + (area ? area?.population : 0);
    }, 0);
    
    setEstimatedPopulation(newPopulation);
    onUpdateTargeting({ areas: newSelectedAreas, population: newPopulation });
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'high': return 'text-warning bg-warning/10 border-warning/20';
      case 'moderate': return 'text-accent bg-accent/10 border-accent/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  if (!currentAlert) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 h-full flex items-center justify-center">
        <div className="text-center">
          <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Alert Selected</h3>
          <p className="text-sm text-muted-foreground">
            Create or select an alert to preview and configure targeting
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Alert Preview & Targeting
        </h2>
        <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getSeverityColor(currentAlert?.severity)}`}>
          {currentAlert?.severity?.toUpperCase()}
        </div>
      </div>
      <div className="space-y-6">
        {/* Geographic Targeting */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-foreground">Target Areas</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowMapSelector(!showMapSelector)}
              iconName="Map"
              iconPosition="left"
            >
              Map Selector
            </Button>
          </div>

          {/* Map Integration Placeholder */}
          {showMapSelector && (
            <div className="mb-4 p-4 bg-muted rounded-lg border-2 border-dashed border-border">
              <div className="aspect-video bg-card rounded-md flex items-center justify-center">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Coastal Area Map"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=40.7128,-74.0060&z=12&output=embed"
                  className="rounded-md"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Interactive map for polygon selection (Integration with Google Maps API)
              </p>
            </div>
          )}

          {/* Area Selection */}
          <div className="grid grid-cols-1 gap-3">
            {mockGeographicAreas?.map((area) => (
              <button
                key={area?.id}
                onClick={() => handleAreaToggle(area?.id)}
                className={`p-3 border rounded-lg text-left transition-all duration-200 ${
                  selectedAreas?.includes(area?.id)
                    ? 'border-primary bg-primary/10' :'border-border bg-card hover:bg-muted'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">{area?.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      Population: {area?.population?.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedAreas?.includes(area?.id) && (
                      <Icon name="Check" size={16} className="text-primary" />
                    )}
                    <Icon name="MapPin" size={16} className="text-muted-foreground" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Population Summary */}
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                Estimated Affected Population:
              </span>
              <span className="text-lg font-semibold text-primary">
                {estimatedPopulation?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Channel Previews */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4">Message Previews</h3>
          <div className="space-y-4">
            {currentAlert?.channels?.map((channelId) => {
              const channel = channelPreviews?.[channelId];
              if (!channel) return null;

              return (
                <div key={channelId} className="border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <Icon name={channel?.icon} size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">{channel?.name}</span>
                  </div>
                  {channelId === 'sms' && (
                    <div className="bg-muted p-3 rounded-md font-mono text-sm">
                      <pre className="whitespace-pre-wrap text-foreground">
                        {channel?.format(currentAlert)}
                      </pre>
                    </div>
                  )}
                  {channelId === 'push' && (
                    <div className="bg-muted p-3 rounded-md">
                      <div className="bg-card border border-border rounded-lg p-3 max-w-xs">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                            <Icon name="Shield" size={12} color="white" />
                          </div>
                          <span className="text-xs font-medium text-foreground">CoastalGuard</span>
                        </div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          {channel?.format(currentAlert)?.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {channel?.format(currentAlert)?.body}
                        </p>
                      </div>
                    </div>
                  )}
                  {channelId === 'web' && (
                    <div className="bg-muted p-3 rounded-md">
                      <div className={`border-l-4 p-3 rounded-r-md ${
                        currentAlert?.severity === 'critical' ? 'border-destructive bg-destructive/10' :
                        currentAlert?.severity === 'high'? 'border-warning bg-warning/10' : 'border-primary bg-primary/10'
                      }`}>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          {channel?.format(currentAlert)?.banner}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {channel?.format(currentAlert)?.message}
                        </p>
                      </div>
                    </div>
                  )}
                  {channelId === 'broadcast' && (
                    <div className="bg-muted p-3 rounded-md">
                      <div className="flex items-start space-x-3">
                        <Icon name="Radio" size={20} className="text-primary mt-1" />
                        <div className="flex-1">
                          <p className="text-sm text-foreground italic">
                            "{channel?.format(currentAlert)}"
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Send Actions */}
        <div className="pt-4 border-t border-border">
          <div className="flex space-x-3">
            <Button
              variant="destructive"
              onClick={() => onSendAlert(currentAlert, { areas: selectedAreas, population: estimatedPopulation })}
              disabled={selectedAreas?.length === 0 || !currentAlert?.channels?.length}
              iconName="Send"
              iconPosition="left"
              className="flex-1"
            >
              Send Alert Now
            </Button>
            <Button
              variant="outline"
              onClick={() => console.log('Schedule alert')}
              iconName="Clock"
            >
              Schedule
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            {currentAlert?.severity === 'critical' ?'Critical alerts require immediate approval' :'Alert will be sent to all selected channels and areas'
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default AlertPreviewPanel;