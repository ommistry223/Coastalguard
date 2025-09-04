import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import realtimeService from '../../services/realtimeService';

const RealTimeAlertsPanel = ({ className = '' }) => {
  const [alerts, setAlerts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Subscribe to real-time alerts
    const handleAlert = (type, data) => {
      if (type === 'alert' && data.type === 'alert') {
        const newAlert = {
          id: data.data.id,
          title: data.data.title,
          description: data.data.description,
          severity: data.data.severity,
          location: data.data.location,
          timestamp: new Date(data.data.timestamp),
          read: false
        };
        
        setAlerts(prev => [newAlert, ...prev]);
        setUnreadCount(prev => prev + 1);
      }
    };

    realtimeService.subscribeToAlerts(handleAlert);

    // Simulate initial alerts
    const initialAlerts = [
      {
        id: 1,
        title: "Storm Surge Warning",
        description: "Critical storm surge conditions expected within 6 hours",
        severity: "critical",
        location: "Miami-Dade County",
        timestamp: new Date(Date.now() - 120000),
        read: false
      },
      {
        id: 2,
        title: "High Wind Advisory",
        description: "Sustained winds 35+ mph with gusts up to 50 mph",
        severity: "high",
        location: "Outer Banks",
        timestamp: new Date(Date.now() - 900000),
        read: true
      }
    ];

    setAlerts(initialAlerts);
    setUnreadCount(initialAlerts.filter(a => !a.read).length);

    return () => {
      realtimeService.unsubscribeFromAlerts(handleAlert);
    };
  }, []);

  const markAsRead = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
    setUnreadCount(prev => prev - 1);
  };

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(alert => ({ ...alert, read: true })));
    setUnreadCount(0);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-destructive border-destructive';
      case 'high': return 'bg-orange-500 border-orange-500';
      case 'moderate': return 'bg-yellow-500 border-yellow-500';
      case 'low': return 'bg-blue-500 border-blue-500';
      default: return 'bg-gray-500 border-gray-500';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hr ago`;
    return timestamp.toLocaleDateString();
  };

  return (
    <div className={`relative ${className}`}>
      {/* Alert Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-accent transition-colors"
      >
        <Icon name="Bell" size={20} className="text-foreground" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Alerts Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Real-time Alerts</h3>
              {unreadCount > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={markAllAsRead}
                  className="text-xs"
                >
                  Mark all as read
                </Button>
              )}
            </div>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {alerts.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground">
                <Icon name="BellOff" size={24} className="mx-auto mb-2" />
                <p>No alerts at this time</p>
              </div>
            ) : (
              <ul>
                {alerts.map((alert) => (
                  <li 
                    key={alert.id} 
                    className={`border-b border-border last:border-b-0 ${
                      !alert.read ? 'bg-accent/50' : ''
                    }`}
                  >
                    <div className="p-4 hover:bg-accent/50 transition-colors">
                      <div className="flex items-start">
                        <div className={`flex-shrink-0 mt-1 w-3 h-3 rounded-full ${getSeverityColor(alert.severity)}`}></div>
                        <div className="ml-3 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-foreground">
                              {alert.title}
                            </h4>
                            {!alert.read && (
                              <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-destructive"></span>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {alert.description}
                          </p>
                          <div className="mt-2 flex items-center text-xs text-muted-foreground">
                            <Icon name="MapPin" size={12} className="mr-1" />
                            <span>{alert.location}</span>
                            <span className="mx-2">•</span>
                            <span>{formatTimeAgo(alert.timestamp)}</span>
                          </div>
                        </div>
                      </div>
                      {!alert.read && (
                        <div className="mt-2 flex justify-end">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => markAsRead(alert.id)}
                            className="text-xs"
                          >
                            Mark as read
                          </Button>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          <div className="p-2 border-t border-border text-center">
            <span className="text-xs text-muted-foreground">
              {realtimeService.getAlertServiceStatus() === 'connected' ? (
                <span className="flex items-center justify-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Live updates connected
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                  Connecting...
                </span>
              )}
            </span>
          </div>
        </div>
      )}
      
      {/* Click outside to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default RealTimeAlertsPanel;