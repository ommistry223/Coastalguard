import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const NavigationBreadcrumbs = () => {
  const location = useLocation();

  const routeMap = {
    '/real-time-monitoring-dashboard': { label: 'Dashboard', parent: null },
    '/interactive-threat-map': { label: 'Threat Map', parent: null },
    '/alert-management-center': { label: 'Alert Management', parent: null },
    '/historical-data-analytics': { label: 'Analytics', parent: null },
    '/login': { label: 'Login', parent: null },
    '/register': { label: 'Register', parent: null },
    '/profile': { label: 'Profile', parent: '/real-time-monitoring-dashboard' },
    '/settings': { label: 'Settings', parent: '/real-time-monitoring-dashboard' },
    '/help': { label: 'Help & Support', parent: '/real-time-monitoring-dashboard' },
  };

  const generateBreadcrumbs = () => {
    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [];

    // Always start with Dashboard as home
    if (location?.pathname !== '/real-time-monitoring-dashboard') {
      breadcrumbs?.push({
        label: 'Dashboard',
        path: '/real-time-monitoring-dashboard',
        isActive: false
      });
    }

    // Add current route
    const currentRoute = routeMap?.[location?.pathname];
    if (currentRoute) {
      // Add parent if exists and not already added
      if (currentRoute?.parent && currentRoute?.parent !== '/real-time-monitoring-dashboard') {
        const parentRoute = routeMap?.[currentRoute?.parent];
        if (parentRoute) {
          breadcrumbs?.push({
            label: parentRoute?.label,
            path: currentRoute?.parent,
            isActive: false
          });
        }
      }

      // Add current page
      breadcrumbs?.push({
        label: currentRoute?.label,
        path: location?.pathname,
        isActive: true
      });
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs on login/register pages or if only one item
  if (location?.pathname === '/login' || location?.pathname === '/register' || breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <Icon name="Home" size={16} className="text-muted-foreground" />
      {breadcrumbs?.map((crumb, index) => (
        <React.Fragment key={crumb?.path}>
          {index > 0 && (
            <Icon name="ChevronRight" size={14} className="text-muted-foreground/60" />
          )}
          {crumb?.isActive ? (
            <span className="text-foreground font-medium" aria-current="page">
              {crumb?.label}
            </span>
          ) : (
            <Link
              to={crumb?.path}
              className="hover:text-foreground transition-colors duration-200"
            >
              {crumb?.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default NavigationBreadcrumbs;