import React from 'react';
import Icon from '../../../components/AppIcon';

const RoleAccessInfo = () => {
  const userRoles = [
    {
      icon: 'Shield',
      title: 'Emergency Coordinators',
      description: 'Full system access for disaster management and emergency response coordination',
      color: 'text-destructive'
    },
    {
      icon: 'Building',
      title: 'Government Officials',
      description: 'Coastal city administration and policy-making dashboard access',
      color: 'text-primary'
    },
    {
      icon: 'Leaf',
      title: 'Environmental NGOs',
      description: 'Conservation monitoring and ecosystem health tracking tools',
      color: 'text-success'
    },
    {
      icon: 'Anchor',
      title: 'Fisherfolk Communities',
      description: 'Local threat notifications and community-specific alert systems',
      color: 'text-secondary'
    },
    {
      icon: 'Radio',
      title: 'Civil Defense Teams',
      description: 'Emergency response coordination and real-time communication tools',
      color: 'text-warning'
    }
  ];

  return (
    <div className="bg-muted/30 rounded-lg p-6 mt-6">
      <div className="text-center mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
          Multi-Stakeholder Access
        </h3>
        <p className="text-sm text-muted-foreground">
          Secure role-based access for coastal protection stakeholders
        </p>
      </div>
      <div className="space-y-3">
        {userRoles?.map((role, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 p-3 bg-card/50 rounded-md hover:bg-card/70 transition-colors duration-200"
          >
            <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 ${role?.color}`}>
              <Icon name={role?.icon} size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {role?.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {role?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Demo Credentials Info */}
      <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-md">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-medium text-primary mb-1">Demo Access Available</p>
            <p className="text-xs text-primary/80">
              Use provided demo credentials to explore different user role interfaces and capabilities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleAccessInfo;