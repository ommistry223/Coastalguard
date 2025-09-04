import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActionToolbar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const getContextualActions = () => {
    const basePath = location?.pathname;
    
    switch (basePath) {
      case '/real-time-monitoring-dashboard':
        return [
          { icon: 'AlertTriangle', label: 'Create Alert', action: () => navigate('/alert-management-center'), color: 'destructive' },
          { icon: 'RefreshCw', label: 'Refresh Data', action: () => window.location?.reload(), color: 'secondary' },
          { icon: 'Download', label: 'Export Report', action: () => console.log('Export report'), color: 'primary' },
        ];
      
      case '/interactive-threat-map':
        return [
          { icon: 'MapPin', label: 'Add Marker', action: () => console.log('Add marker'), color: 'primary' },
          { icon: 'Layers', label: 'Toggle Layers', action: () => console.log('Toggle layers'), color: 'secondary' },
          { icon: 'Camera', label: 'Screenshot', action: () => console.log('Take screenshot'), color: 'accent' },
        ];
      
      case '/alert-management-center':
        return [
          { icon: 'Plus', label: 'New Alert', action: () => console.log('Create new alert'), color: 'destructive' },
          { icon: 'Send', label: 'Broadcast', action: () => console.log('Broadcast alert'), color: 'warning' },
          { icon: 'Archive', label: 'Archive Old', action: () => console.log('Archive alerts'), color: 'secondary' },
        ];
      
      case '/historical-data-analytics':
        return [
          { icon: 'BarChart3', label: 'Generate Report', action: () => console.log('Generate report'), color: 'primary' },
          { icon: 'Filter', label: 'Apply Filters', action: () => console.log('Apply filters'), color: 'secondary' },
          { icon: 'Share', label: 'Share Analysis', action: () => console.log('Share analysis'), color: 'accent' },
        ];
      
      default:
        return [
          { icon: 'Home', label: 'Dashboard', action: () => navigate('/real-time-monitoring-dashboard'), color: 'primary' },
          { icon: 'AlertTriangle', label: 'Quick Alert', action: () => navigate('/alert-management-center'), color: 'destructive' },
          { icon: 'HelpCircle', label: 'Help', action: () => navigate('/help'), color: 'secondary' },
        ];
    }
  };

  const actions = getContextualActions();

  const getButtonVariant = (color) => {
    switch (color) {
      case 'destructive': return 'destructive';
      case 'warning': return 'warning';
      case 'secondary': return 'secondary';
      case 'accent': return 'outline';
      default: return 'default';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Actions */}
      {isExpanded && (
        <div className="mb-4 space-y-2 animate-slide-in">
          {actions?.map((action, index) => (
            <div
              key={index}
              className="flex items-center justify-end"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mr-3 px-2 py-1 bg-popover border border-border rounded-md shadow-elevation-1 text-xs font-medium text-foreground opacity-0 animate-fade-in">
                {action?.label}
              </div>
              <Button
                variant={getButtonVariant(action?.color)}
                size="icon"
                onClick={() => {
                  action?.action();
                  setIsExpanded(false);
                }}
                className="w-12 h-12 shadow-elevation-2 hover:shadow-elevation-1 transition-all duration-200"
              >
                <Icon name={action?.icon} size={20} />
              </Button>
            </div>
          ))}
        </div>
      )}
      {/* Main Action Button */}
      <Button
        variant="default"
        size="icon"
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 shadow-elevation-2 hover:shadow-elevation-1 transition-all duration-300 ${
          isExpanded ? 'rotate-45' : 'rotate-0'
        }`}
      >
        <Icon name={isExpanded ? 'X' : 'Zap'} size={24} />
      </Button>
    </div>
  );
};

export default QuickActionToolbar;