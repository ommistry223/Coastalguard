import React from 'react';
import Icon from '../../../components/AppIcon';

const AnomalyDetectionWidget = ({ anomalies }) => {
  const getAnomalyIcon = (type) => {
    switch (type) {
      case 'temperature':
        return 'Thermometer';
      case 'salinity':
        return 'Droplets';
      case 'ph_level':
        return 'TestTube';
      case 'turbidity':
        return 'Eye';
      case 'dissolved_oxygen':
        return 'Wind';
      default:
        return 'AlertCircle';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getConfidenceBg = (confidence) => {
    if (confidence >= 90) return 'bg-success/10';
    if (confidence >= 70) return 'bg-warning/10';
    return 'bg-destructive/10';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">AI/ML Anomaly Detection</h3>
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span>Real-time Analysis</span>
        </div>
      </div>
      {anomalies?.length === 0 ? (
        <div className="text-center py-6">
          <Icon name="CheckCircle" size={32} className="text-success mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No anomalies detected</p>
          <p className="text-xs text-muted-foreground">All parameters within normal ranges</p>
        </div>
      ) : (
        <div className="space-y-3">
          {anomalies?.map((anomaly) => (
            <div
              key={anomaly?.id}
              className={`p-3 rounded-lg border ${getConfidenceBg(anomaly?.confidence)} hover:shadow-elevation-1 transition-all duration-200`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name={getAnomalyIcon(anomaly?.type)} size={16} className="text-foreground" />
                  <span className="text-sm font-medium text-foreground">{anomaly?.parameter}</span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceBg(anomaly?.confidence)} ${getConfidenceColor(anomaly?.confidence)}`}>
                  {anomaly?.confidence}% confidence
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-2">{anomaly?.description}</p>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current:</span>
                  <span className="font-medium text-foreground">{anomaly?.currentValue} {anomaly?.unit}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Expected:</span>
                  <span className="font-medium text-foreground">{anomaly?.expectedValue} {anomaly?.unit}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Deviation:</span>
                  <span className={`font-medium ${anomaly?.deviation > 0 ? 'text-destructive' : 'text-success'}`}>
                    {anomaly?.deviation > 0 ? '+' : ''}{anomaly?.deviation}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium text-foreground">{anomaly?.location}</span>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Detected: {anomaly?.detectedAt}</span>
                  <div className="flex items-center space-x-1">
                    <Icon name="Brain" size={12} className="text-primary" />
                    <span className="text-primary">ML Model: {anomaly?.model}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Model Performance Indicator */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <Icon name="Cpu" size={14} className="text-primary" />
            <span className="text-muted-foreground">Model Accuracy: 94.2%</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-secondary" />
            <span className="text-muted-foreground">Last Training: 2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnomalyDetectionWidget;