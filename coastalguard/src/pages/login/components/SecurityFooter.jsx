import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFooter = () => {
  const securityBadges = [
    {
      icon: 'Shield',
      label: 'Government Certified',
      description: 'Approved by National Emergency Management'
    },
    {
      icon: 'Lock',
      label: 'ISO 27001 Compliant',
      description: 'International security standards certified'
    },
    {
      icon: 'CheckCircle',
      label: 'Environmental Compliance',
      description: 'EPA and environmental agency endorsed'
    },
    {
      icon: 'Award',
      label: 'Emergency Response Authority',
      description: 'Certified by disaster management agencies'
    }
  ];

  return (
    <footer className="mt-8 pt-6 border-t border-border">
      <div className="text-center mb-4">
        <h4 className="text-sm font-medium text-foreground mb-2">
          Trusted by Government Agencies
        </h4>
        <p className="text-xs text-muted-foreground">
          Certified security and compliance for critical infrastructure protection
        </p>
      </div>
      {/* Security Badges Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {securityBadges?.map((badge, index) => (
          <div
            key={index}
            className="flex items-center space-x-2 p-2 bg-muted/30 rounded-md hover:bg-muted/50 transition-colors duration-200"
            title={badge?.description}
          >
            <div className="w-6 h-6 bg-success/20 text-success rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name={badge?.icon} size={12} />
            </div>
            <span className="text-xs font-medium text-foreground truncate">
              {badge?.label}
            </span>
          </div>
        ))}
      </div>
      {/* Copyright and Links */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
          <button className="hover:text-foreground transition-colors duration-200">
            Privacy Policy
          </button>
          <span>•</span>
          <button className="hover:text-foreground transition-colors duration-200">
            Terms of Service
          </button>
          <span>•</span>
          <button className="hover:text-foreground transition-colors duration-200">
            Support
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date()?.getFullYear()} CoastalGuard Emergency Response System. All rights reserved.
        </p>
      </div>
      {/* Emergency Contact */}
      <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
        <div className="flex items-center justify-center space-x-2">
          <Icon name="Phone" size={14} className="text-destructive" />
          <span className="text-xs font-medium text-destructive">
            Emergency Hotline: 1-800-COASTAL (24/7)
          </span>
        </div>
      </div>
    </footer>
  );
};

export default SecurityFooter;