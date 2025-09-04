import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveAlertsPanel = ({ alerts, onAlertAction }) => {
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate acknowledgment updates
      alerts?.forEach(alert => {
        if (alert?.status === 'sent') {
          alert.acknowledgments = Math.min(
            alert?.acknowledgments + Math.floor(Math.random() * 5),
            alert?.targetPopulation
          );
          alert.deliveryStatus = {
            ...alert?.deliveryStatus,
            delivered: Math.min(
              alert?.deliveryStatus?.delivered + Math.floor(Math.random() * 10),
              alert?.targetPopulation
            )
          };
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [alerts]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent': return 'text-success bg-success/10 border-success/20';
      case 'sending': return 'text-warning bg-warning/10 border-warning/20';
      case 'draft': return 'text-muted-foreground bg-muted border-border';
      case 'failed': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'scheduled': return 'text-accent bg-accent/10 border-accent/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'moderate': return 'Info';
      case 'low': return 'CheckCircle';
      default: return 'Bell';
    }
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  const filteredAlerts = alerts?.filter(alert => {
    if (filterStatus === 'all') return true;
    return alert?.status === filterStatus;
  });

  const activeAlerts = filteredAlerts?.filter(alert => 
    ['sent', 'sending', 'scheduled']?.includes(alert?.status)
  );

  return (
    <div className="bg-card border border-border rounded-lg p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Active Alerts
        </h2>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
        </div>
      </div>
      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
        {[
          { key: 'all', label: 'All', count: alerts?.length },
          { key: 'sent', label: 'Active', count: activeAlerts?.length },
          { key: 'draft', label: 'Drafts', count: alerts?.filter(a => a?.status === 'draft')?.length }
        ]?.map((tab) => (
          <button
            key={tab?.key}
            onClick={() => setFilterStatus(tab?.key)}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
              filterStatus === tab?.key
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab?.label} ({tab?.count})
          </button>
        ))}
      </div>
      {/* Alerts List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredAlerts?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Alerts</h3>
            <p className="text-sm text-muted-foreground">
              {filterStatus === 'all' ?'No alerts have been created yet'
                : `No ${filterStatus} alerts found`
              }
            </p>
          </div>
        ) : (
          filteredAlerts?.map((alert) => (
            <div
              key={alert?.id}
              className={`border rounded-lg p-4 transition-all duration-200 cursor-pointer ${
                selectedAlert?.id === alert?.id
                  ? 'border-primary bg-primary/5' :'border-border bg-card hover:bg-muted/50'
              }`}
              onClick={() => setSelectedAlert(selectedAlert?.id === alert?.id ? null : alert)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={getSeverityIcon(alert?.severity)} 
                    size={20} 
                    className={
                      alert?.severity === 'critical' ? 'text-destructive' :
                      alert?.severity === 'high' ? 'text-warning' :
                      alert?.severity === 'moderate'? 'text-accent' : 'text-success'
                    }
                  />
                  <div>
                    <h4 className="text-sm font-medium text-foreground line-clamp-1">
                      {alert?.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {getTimeAgo(alert?.createdAt)} • {alert?.author}
                    </p>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(alert?.status)}`}>
                  {alert?.status}
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {alert?.customMessage}
              </p>

              {/* Alert Metrics */}
              {alert?.status === 'sent' && (
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-foreground">
                      {alert?.deliveryStatus?.delivered || 0}
                    </div>
                    <div className="text-xs text-muted-foreground">Delivered</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-primary">
                      {alert?.acknowledgments || 0}
                    </div>
                    <div className="text-xs text-muted-foreground">Acknowledged</div>
                  </div>
                </div>
              )}

              {/* Delivery Progress */}
              {alert?.status === 'sent' && alert?.targetPopulation && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Delivery Progress</span>
                    <span>
                      {Math.round(((alert?.deliveryStatus?.delivered || 0) / alert?.targetPopulation) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.min(((alert?.deliveryStatus?.delivered || 0) / alert?.targetPopulation) * 100, 100)}%` 
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Channels */}
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-xs text-muted-foreground">Channels:</span>
                <div className="flex space-x-1">
                  {alert?.channels?.map((channel) => (
                    <div
                      key={channel}
                      className="px-2 py-1 bg-muted text-xs rounded-full text-muted-foreground"
                    >
                      {channel?.toUpperCase()}
                    </div>
                  ))}
                </div>
              </div>

              {/* Expanded Actions */}
              {selectedAlert?.id === alert?.id && (
                <div className="pt-3 border-t border-border">
                  <div className="flex space-x-2">
                    {alert?.status === 'sent' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e?.stopPropagation();
                            onAlertAction('escalate', alert);
                          }}
                          iconName="TrendingUp"
                          iconPosition="left"
                        >
                          Escalate
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e?.stopPropagation();
                            onAlertAction('update', alert);
                          }}
                          iconName="Edit"
                          iconPosition="left"
                        >
                          Update
                        </Button>
                      </>
                    )}
                    {alert?.status === 'draft' && (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={(e) => {
                          e?.stopPropagation();
                          onAlertAction('send', alert);
                        }}
                        iconName="Send"
                        iconPosition="left"
                      >
                        Send Now
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e?.stopPropagation();
                        onAlertAction('view_details', alert);
                      }}
                      iconName="Eye"
                      iconPosition="left"
                    >
                      Details
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {/* Quick Stats */}
      {activeAlerts?.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-foreground">
                {activeAlerts?.length}
              </div>
              <div className="text-xs text-muted-foreground">Active</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-primary">
                {activeAlerts?.reduce((sum, alert) => sum + (alert?.acknowledgments || 0), 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Acks</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-success">
                {activeAlerts?.reduce((sum, alert) => sum + (alert?.targetPopulation || 0), 0)}
              </div>
              <div className="text-xs text-muted-foreground">Reached</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveAlertsPanel;