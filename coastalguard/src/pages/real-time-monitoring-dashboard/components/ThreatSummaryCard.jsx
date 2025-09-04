import React from 'react';
import Icon from '../../../components/AppIcon';

const ThreatSummaryCard = ({ threat }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bgColor: 'bg-destructive/10',
          textColor: 'text-destructive',
          borderColor: 'border-destructive/20',
          icon: 'AlertTriangle'
        };
      case 'high':
        return {
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          borderColor: 'border-warning/20',
          icon: 'AlertCircle'
        };
      case 'moderate':
        return {
          bgColor: 'bg-accent/10',
          textColor: 'text-accent',
          borderColor: 'border-accent/20',
          icon: 'Info'
        };
      default:
        return {
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          borderColor: 'border-success/20',
          icon: 'CheckCircle'
        };
    }
  };

  const config = getSeverityConfig(threat?.severity);

  return (
    <div className={`p-4 rounded-lg border ${config?.bgColor} ${config?.borderColor} hover:shadow-elevation-1 transition-all duration-200`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name={config?.icon} size={20} className={config?.textColor} />
          <h3 className="font-semibold text-foreground">{threat?.type}</h3>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${config?.bgColor} ${config?.textColor}`}>
          {threat?.severity?.toUpperCase()}
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-3">{threat?.description}</p>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Icon name="MapPin" size={14} />
          <span>{threat?.location}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Clock" size={14} />
          <span>{threat?.timestamp}</span>
        </div>
      </div>
      {threat?.affectedArea && (
        <div className="mt-2 pt-2 border-t border-border">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Affected Area:</span>
            <span className="font-medium text-foreground">{threat?.affectedArea}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreatSummaryCard;