import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const UserRoleIndicator = ({ currentUser = null, onRoleChange = () => {} }) => {
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);

  // Mock user data - in real app this would come from auth context
  const defaultUser = {
    name: 'Emergency Coordinator',
    email: 'admin@coastalguard.gov',
    currentRole: 'emergency_coordinator',
    availableRoles: [
      {
        id: 'emergency_coordinator',
        name: 'Emergency Coordinator',
        organization: 'CoastalGuard Emergency Response',
        permissions: ['create_alerts', 'manage_users', 'view_all_data'],
        color: 'destructive'
      },
      {
        id: 'data_analyst',
        name: 'Data Analyst',
        organization: 'Environmental Research Division',
        permissions: ['view_analytics', 'export_data', 'create_reports'],
        color: 'primary'
      },
      {
        id: 'field_observer',
        name: 'Field Observer',
        organization: 'Coastal Monitoring Team',
        permissions: ['submit_observations', 'view_local_data'],
        color: 'secondary'
      }
    ]
  };

  const user = currentUser || defaultUser;
  const currentRoleData = user?.availableRoles?.find(role => role?.id === user?.currentRole);

  const handleRoleSwitch = (roleId) => {
    onRoleChange(roleId);
    setIsRoleMenuOpen(false);
  };

  const getRoleIcon = (roleId) => {
    switch (roleId) {
      case 'emergency_coordinator': return 'Shield';
      case 'data_analyst': return 'BarChart3';
      case 'field_observer': return 'Binoculars';
      default: return 'User';
    }
  };

  const getRoleBadgeColor = (color) => {
    switch (color) {
      case 'destructive': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'primary': return 'bg-primary/10 text-primary border-primary/20';
      case 'secondary': return 'bg-secondary/10 text-secondary border-secondary/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="relative">
      {/* Role Indicator Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
        className="flex items-center space-x-2 h-auto py-2"
      >
        <div className={`px-2 py-1 rounded-md border text-xs font-medium ${getRoleBadgeColor(currentRoleData?.color)}`}>
          <div className="flex items-center space-x-1">
            <Icon name={getRoleIcon(user?.currentRole)} size={12} />
            <span className="hidden sm:inline">{currentRoleData?.name}</span>
          </div>
        </div>
        <Icon name="ChevronDown" size={14} className="text-muted-foreground" />
      </Button>
      {/* Role Selection Dropdown */}
      {isRoleMenuOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-elevation-2 py-2 z-50">
          <div className="px-3 py-2 border-b border-border">
            <p className="text-sm font-medium text-foreground">Switch Role</p>
            <p className="text-xs text-muted-foreground">Select your active role context</p>
          </div>

          <div className="py-1">
            {user?.availableRoles?.map((role) => (
              <button
                key={role?.id}
                onClick={() => handleRoleSwitch(role?.id)}
                className={`w-full px-3 py-3 text-left hover:bg-muted transition-colors duration-200 ${
                  role?.id === user?.currentRole ? 'bg-muted/50' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-1.5 rounded-md ${getRoleBadgeColor(role?.color)}`}>
                    <Icon name={getRoleIcon(role?.id)} size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-foreground truncate">
                        {role?.name}
                      </p>
                      {role?.id === user?.currentRole && (
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {role?.organization}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {role?.permissions?.slice(0, 2)?.map((permission) => (
                        <span
                          key={permission}
                          className="text-xs px-1.5 py-0.5 bg-muted text-muted-foreground rounded"
                        >
                          {permission?.replace('_', ' ')}
                        </span>
                      ))}
                      {role?.permissions?.length > 2 && (
                        <span className="text-xs text-muted-foreground">
                          +{role?.permissions?.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="px-3 py-2 border-t border-border">
            <button
              onClick={() => setIsRoleMenuOpen(false)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Manage Roles & Permissions
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserRoleIndicator;