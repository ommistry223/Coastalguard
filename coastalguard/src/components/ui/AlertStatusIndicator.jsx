import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const AlertStatusIndicator = ({ position = 'header' }) => {
  const [alertStatus, setAlertStatus] = useState({
    level: 'normal', // normal, warning, critical
    count: 0,
    lastUpdate: new Date(),
    message: 'All Systems Normal'
  });

  // Simulate real-time alert updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate random alert status changes for demo
      const statuses = [
        { level: 'normal', count: 0, message: 'All Systems Normal' },
        { level: 'warning', count: 2, message: '2 Weather Advisories' },
        { level: 'critical', count: 1, message: '1 Critical Alert' }
      ];
      
      const randomStatus = statuses?.[Math.floor(Math.random() * statuses?.length)];
      setAlertStatus({
        ...randomStatus,
        lastUpdate: new Date()
      });
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    switch (alertStatus?.level) {
      case 'critical':
        return {
          bgColor: 'bg-destructive/10',
          textColor: 'text-destructive',
          dotColor: 'bg-destructive',
          icon: 'AlertTriangle',
          animation: 'animate-pulse-alert'
        };
      case 'warning':
        return {
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          dotColor: 'bg-warning',
          icon: 'AlertCircle',
          animation: 'animate-pulse-alert'
        };
      default:
        return {
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          dotColor: 'bg-success',
          icon: 'CheckCircle',
          animation: 'animate-pulse'
        };
    }
  };

  const config = getStatusConfig();

  if (position === 'floating') {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <Link
          to="/alert-management-center"
          className={`flex items-center space-x-3 px-4 py-3 ${config?.bgColor} ${config?.textColor} rounded-lg shadow-elevation-2 hover:shadow-elevation-1 transition-all duration-200 backdrop-blur-sm`}
        >
          <div className={`w-3 h-3 ${config?.dotColor} rounded-full ${config?.animation}`}></div>
          <div className="flex items-center space-x-2">
            <Icon name={config?.icon} size={16} />
            <span className="text-sm font-medium">{alertStatus?.message}</span>
          </div>
          {alertStatus?.count > 0 && (
            <div className={`px-2 py-1 ${config?.dotColor} text-white text-xs rounded-full font-medium`}>
              {alertStatus?.count}
            </div>
          )}
        </Link>
      </div>
    );
  }

  return (
    <Link
      to="/alert-management-center"
      className={`flex items-center space-x-2 px-3 py-1 ${config?.bgColor} ${config?.textColor} rounded-full hover:opacity-80 transition-opacity duration-200`}
      title={`Last updated: ${alertStatus?.lastUpdate?.toLocaleTimeString()}`}
    >
      <div className={`w-2 h-2 ${config?.dotColor} rounded-full ${config?.animation}`}></div>
      <Icon name={config?.icon} size={14} />
      <span className="text-sm font-medium">{alertStatus?.message}</span>
      {alertStatus?.count > 0 && (
        <div className={`px-1.5 py-0.5 ${config?.dotColor} text-white text-xs rounded-full font-medium min-w-[18px] text-center`}>
          {alertStatus?.count}
        </div>
      )}
    </Link>
  );
};

export default AlertStatusIndicator;