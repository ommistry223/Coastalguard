import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ThreatFilterBar = ({ filters, onFilterChange }) => {
  const threatTypes = [
    { value: 'all', label: 'All Threats' },
    { value: 'storm_surge', label: 'Storm Surge' },
    { value: 'erosion', label: 'Coastal Erosion' },
    { value: 'pollution', label: 'Pollution' },
    { value: 'illegal_activity', label: 'Illegal Activity' },
    { value: 'algal_bloom', label: 'Algal Bloom' },
    { value: 'cyclonic', label: 'Cyclonic Activity' }
  ];

  const severityLevels = [
    { value: 'all', label: 'All Severities' },
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'low', label: 'Low' }
  ];

  const timeRanges = [
    { value: '1h', label: 'Last Hour' },
    { value: '6h', label: 'Last 6 Hours' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' }
  ];

  const handleQuickFilter = (type) => {
    onFilterChange({ ...filters, threatType: type });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        {/* Quick Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filters?.threatType === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleQuickFilter('all')}
          >
            <Icon name="Globe" size={16} />
            All
          </Button>
          <Button
            variant={filters?.threatType === 'storm_surge' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleQuickFilter('storm_surge')}
          >
            <Icon name="Waves" size={16} />
            Storm Surge
          </Button>
          <Button
            variant={filters?.threatType === 'erosion' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleQuickFilter('erosion')}
          >
            <Icon name="Mountain" size={16} />
            Erosion
          </Button>
          <Button
            variant={filters?.threatType === 'pollution' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleQuickFilter('pollution')}
          >
            <Icon name="Droplets" size={16} />
            Pollution
          </Button>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Select
            options={threatTypes}
            value={filters?.threatType}
            onChange={(value) => onFilterChange({ ...filters, threatType: value })}
            placeholder="Select threat type"
            className="min-w-[160px]"
          />
          
          <Select
            options={severityLevels}
            value={filters?.severity}
            onChange={(value) => onFilterChange({ ...filters, severity: value })}
            placeholder="Select severity"
            className="min-w-[140px]"
          />
          
          <Select
            options={timeRanges}
            value={filters?.timeRange}
            onChange={(value) => onFilterChange({ ...filters, timeRange: value })}
            placeholder="Select time range"
            className="min-w-[140px]"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onFilterChange({
              threatType: 'all',
              severity: 'all',
              timeRange: '24h'
            })}
          >
            <Icon name="RotateCcw" size={16} />
            Reset
          </Button>
          
          <Button variant="outline" size="sm">
            <Icon name="Download" size={16} />
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ThreatFilterBar;