import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import RealTimeAlertsPanel from './RealTimeAlertsPanel';

const Header = ({ onSidebarToggle, sidebarExpanded = false }) => {
  const location = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Dashboard', path: '/real-time-monitoring-dashboard', icon: 'Activity' },
    { label: 'Threat Map', path: '/interactive-threat-map', icon: 'Map' },
    { label: 'Alerts', path: '/alert-management-center', icon: 'AlertTriangle' },
    { label: 'Analytics', path: '/historical-data-analytics', icon: 'BarChart3' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Left Section - Logo and Navigation Toggle */}
        <div className="flex items-center space-x-4">
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onSidebarToggle}
            className="lg:hidden"
          >
            <Icon name="Menu" size={20} />
          </Button>

          {/* Logo */}
          <Link to="/real-time-monitoring-dashboard" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Shield" size={20} color="white" />
            </div>
            <span className="text-xl font-heading font-semibold text-foreground">
              CoastalGuard
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 ml-8">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Section - Alert Status, Real-time Alerts and User Menu */}
        <div className="flex items-center space-x-4">
          {/* Alert Status Indicator */}
          <div className="flex items-center space-x-2 px-3 py-1 bg-success/10 text-success rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-alert"></div>
            <span className="text-sm font-medium">All Systems Normal</span>
          </div>

          {/* Real-time Alerts Panel */}
          <RealTimeAlertsPanel />

          {/* User Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <Icon name="User" size={16} />
              </div>
              <span className="hidden md:block text-sm font-medium">Admin</span>
              <Icon name="ChevronDown" size={16} />
            </Button>

            {/* User Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-md shadow-elevation-2 py-1 z-50">
                <div className="px-3 py-2 border-b border-border">
                  <p className="text-sm font-medium text-foreground">Emergency Coordinator</p>
                  <p className="text-xs text-muted-foreground">admin@coastalguard.gov</p>
                </div>
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Icon name="User" size={16} />
                  <span>Profile</span>
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Icon name="Settings" size={16} />
                  <span>Settings</span>
                </Link>
                <div className="border-t border-border mt-1 pt-1">
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      // Handle logout
                    }}
                    className="flex items-center space-x-2 px-3 py-2 text-sm text-destructive hover:bg-muted w-full text-left"
                  >
                    <Icon name="LogOut" size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;