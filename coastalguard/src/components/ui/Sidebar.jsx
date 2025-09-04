import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isOpen = false, onClose, isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/real-time-monitoring-dashboard',
      icon: 'Activity',
      description: 'Real-time monitoring overview'
    },
    {
      label: 'Threat Map',
      path: '/interactive-threat-map',
      icon: 'Map',
      description: 'Interactive coastal threat visualization'
    },
    {
      label: 'Alerts',
      path: '/alert-management-center',
      icon: 'AlertTriangle',
      description: 'Emergency alert management'
    },
    {
      label: 'Analytics',
      path: '/historical-data-analytics',
      icon: 'BarChart3',
      description: 'Historical data analysis'
    },
  ];

  const isActivePath = (path) => location?.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 z-50 bg-card border-r border-border transition-all duration-300 ease-in-out ${
          isCollapsed ? 'w-16' : 'w-72'
        } ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <h2 className="text-lg font-heading font-semibold text-foreground">
                Navigation
              </h2>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              className="hidden lg:flex"
            >
              <Icon name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    onClose();
                  }
                }}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
                title={isCollapsed ? item?.label : ''}
              >
                <div className="flex-shrink-0">
                  <Icon
                    name={item?.icon}
                    size={20}
                    className={isActivePath(item?.path) ? 'text-primary-foreground' : ''}
                  />
                </div>
                {!isCollapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item?.label}</p>
                    <p className="text-xs opacity-75 truncate">{item?.description}</p>
                  </div>
                )}
              </Link>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-border">
            {!isCollapsed ? (
              <div className="space-y-2">
                <Link
                  to="/help"
                  className="flex items-center space-x-3 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors duration-200"
                >
                  <Icon name="HelpCircle" size={16} />
                  <span>Help & Support</span>
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center space-x-3 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors duration-200"
                >
                  <Icon name="Settings" size={16} />
                  <span>Settings</span>
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/help"
                  className="flex items-center justify-center p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors duration-200"
                  title="Help & Support"
                >
                  <Icon name="HelpCircle" size={16} />
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center justify-center p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors duration-200"
                  title="Settings"
                >
                  <Icon name="Settings" size={16} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;