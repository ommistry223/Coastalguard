import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveAlertsList = ({ alerts }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bgColor: 'bg-destructive/10',
          textColor: 'text-destructive',
          borderColor: 'border-l-destructive',
          icon: 'AlertTriangle'
        };
      case 'high':
        return {
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          borderColor: 'border-l-warning',
          icon: 'AlertCircle'
        };
      case 'moderate':
        return {
          bgColor: 'bg-accent/10',
          textColor: 'text-accent',
          borderColor: 'border-l-accent',
          icon: 'Info'
        };
      default:
        return {
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          borderColor: 'border-l-success',
          icon: 'CheckCircle'
        };
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - alertTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Active Alerts</h3>
        <Link to="/alert-management-center">
          <Button variant="outline" size="sm">
            View All
          </Button>
        </Link>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {alerts?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-2" />
            <p className="text-muted-foreground">No active alerts</p>
            <p className="text-xs text-muted-foreground">All systems are operating normally</p>
          </div>
        ) : (
          alerts?.map((alert) => {
            const config = getSeverityConfig(alert?.severity);
            
            return (
              <div
                key={alert?.id}
                className={`p-3 rounded-lg border-l-4 ${config?.bgColor} ${config?.borderColor} hover:shadow-elevation-1 transition-all duration-200`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon name={config?.icon} size={16} className={config?.textColor} />
                    <span className="text-sm font-medium text-foreground">{alert?.title}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{getTimeAgo(alert?.timestamp)}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{alert?.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="MapPin" size={12} />
                    <span>{alert?.location}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="xs">
                      <Icon name="Eye" size={12} />
                    </Button>
                    <Button variant="ghost" size="xs">
                      <Icon name="MessageSquare" size={12} />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ActiveAlertsList;