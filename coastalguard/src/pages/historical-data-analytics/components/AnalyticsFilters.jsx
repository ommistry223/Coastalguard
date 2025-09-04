import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const AnalyticsFilters = ({ onFiltersChange, activeFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: { start: '2024-01-01', end: '2024-09-01' },
    threatTypes: [],
    geographicAreas: [],
    dataSources: [],
    ...activeFilters
  });

  const threatTypeOptions = [
    { value: 'storm_surge', label: 'Storm Surge' },
    { value: 'coastal_erosion', label: 'Coastal Erosion' },
    { value: 'sea_level_rise', label: 'Sea Level Rise' },
    { value: 'pollution', label: 'Water Pollution' },
    { value: 'algal_bloom', label: 'Algal Blooms' },
    { value: 'cyclonic_activity', label: 'Cyclonic Activity' },
    { value: 'illegal_activity', label: 'Illegal Activities' }
  ];

  const geographicAreaOptions = [
    { value: 'north_coast', label: 'North Coast Region' },
    { value: 'south_coast', label: 'South Coast Region' },
    { value: 'east_coast', label: 'East Coast Region' },
    { value: 'west_coast', label: 'West Coast Region' },
    { value: 'gulf_region', label: 'Gulf Region' },
    { value: 'island_territories', label: 'Island Territories' }
  ];

  const dataSourceOptions = [
    { value: 'sensors', label: 'IoT Sensors' },
    { value: 'satellite', label: 'Satellite Imagery' },
    { value: 'ai_ml', label: 'AI/ML Analysis' },
    { value: 'weather_stations', label: 'Weather Stations' },
    { value: 'tide_gauges', label: 'Tide Gauges' },
    { value: 'community_reports', label: 'Community Reports' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...filters, [key]: value };
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleDateRangeChange = (type, value) => {
    const updatedDateRange = { ...filters?.dateRange, [type]: value };
    handleFilterChange('dateRange', updatedDateRange);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      dateRange: { start: '2024-01-01', end: '2024-09-01' },
      threatTypes: [],
      geographicAreas: [],
      dataSources: []
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    return filters?.threatTypes?.length + filters?.geographicAreas?.length + filters?.dataSources?.length;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Advanced Filters</h3>
          {getActiveFilterCount() > 0 && (
            <div className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full font-medium">
              {getActiveFilterCount()} active
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear All
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={20} />
          </Button>
        </div>
      </div>
      {/* Date Range - Always Visible */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          label="Start Date"
          type="date"
          value={filters?.dateRange?.start}
          onChange={(e) => handleDateRangeChange('start', e?.target?.value)}
          className="w-full"
        />
        <Input
          label="End Date"
          type="date"
          value={filters?.dateRange?.end}
          onChange={(e) => handleDateRangeChange('end', e?.target?.value)}
          className="w-full"
        />
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="space-y-4 animate-slide-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Select
              label="Threat Types"
              placeholder="Select threat types..."
              multiple
              searchable
              clearable
              options={threatTypeOptions}
              value={filters?.threatTypes}
              onChange={(value) => handleFilterChange('threatTypes', value)}
            />
            
            <Select
              label="Geographic Areas"
              placeholder="Select areas..."
              multiple
              searchable
              clearable
              options={geographicAreaOptions}
              value={filters?.geographicAreas}
              onChange={(value) => handleFilterChange('geographicAreas', value)}
            />
            
            <Select
              label="Data Sources"
              placeholder="Select sources..."
              multiple
              searchable
              clearable
              options={dataSourceOptions}
              value={filters?.dataSources}
              onChange={(value) => handleFilterChange('dataSources', value)}
            />
          </div>

          {/* Quick Date Presets */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
            <span className="text-sm font-medium text-muted-foreground mr-2">Quick Select:</span>
            {[
              { label: 'Last 30 Days', days: 30 },
              { label: 'Last 90 Days', days: 90 },
              { label: 'Last 6 Months', days: 180 },
              { label: 'Last Year', days: 365 }
            ]?.map((preset) => (
              <Button
                key={preset?.label}
                variant="outline"
                size="sm"
                onClick={() => {
                  const endDate = new Date();
                  const startDate = new Date();
                  startDate?.setDate(endDate?.getDate() - preset?.days);
                  handleFilterChange('dateRange', {
                    start: startDate?.toISOString()?.split('T')?.[0],
                    end: endDate?.toISOString()?.split('T')?.[0]
                  });
                }}
              >
                {preset?.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsFilters;