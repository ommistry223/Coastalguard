import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendAnalysisCharts = ({ filters }) => {
  const [activeChart, setActiveChart] = useState('sea_level');

  // Mock data for different trend analyses
  const seaLevelData = [
    { month: 'Jan 2024', level: 1.2, prediction: 1.25, historical: 1.1 },
    { month: 'Feb 2024', level: 1.3, prediction: 1.35, historical: 1.15 },
    { month: 'Mar 2024', level: 1.4, prediction: 1.42, historical: 1.2 },
    { month: 'Apr 2024', level: 1.5, prediction: 1.48, historical: 1.25 },
    { month: 'May 2024', level: 1.6, prediction: 1.55, historical: 1.3 },
    { month: 'Jun 2024', level: 1.7, prediction: 1.65, historical: 1.35 },
    { month: 'Jul 2024', level: 1.8, prediction: 1.75, historical: 1.4 },
    { month: 'Aug 2024', level: 1.9, prediction: 1.85, historical: 1.45 }
  ];

  const stormFrequencyData = [
    { year: '2020', storms: 12, severe: 3, category5: 1 },
    { year: '2021', storms: 15, severe: 5, category5: 2 },
    { year: '2022', storms: 18, severe: 7, category5: 1 },
    { year: '2023', storms: 14, severe: 4, category5: 0 },
    { year: '2024', storms: 16, severe: 6, category5: 2 }
  ];

  const pollutionLevelsData = [
    { month: 'Jan', nitrogen: 45, phosphorus: 32, microplastics: 78, oilSpills: 12 },
    { month: 'Feb', nitrogen: 42, phosphorus: 35, microplastics: 82, oilSpills: 8 },
    { month: 'Mar', nitrogen: 48, phosphorus: 38, microplastics: 85, oilSpills: 15 },
    { month: 'Apr', nitrogen: 52, phosphorus: 41, microplastics: 88, oilSpills: 10 },
    { month: 'May', nitrogen: 55, phosphorus: 44, microplastics: 92, oilSpills: 18 },
    { month: 'Jun', nitrogen: 58, phosphorus: 47, microplastics: 95, oilSpills: 22 },
    { month: 'Jul', nitrogen: 61, phosphorus: 50, microplastics: 98, oilSpills: 25 },
    { month: 'Aug', nitrogen: 59, phosphorus: 48, microplastics: 96, oilSpills: 20 }
  ];

  const erosionProgressionData = [
    { location: 'North Beach', rate2020: 2.1, rate2021: 2.3, rate2022: 2.8, rate2023: 3.2, rate2024: 3.5 },
    { location: 'South Cove', rate2020: 1.8, rate2021: 2.0, rate2022: 2.2, rate2023: 2.5, rate2024: 2.7 },
    { location: 'East Shore', rate2020: 3.2, rate2021: 3.5, rate2022: 3.8, rate2023: 4.1, rate2024: 4.4 },
    { location: 'West Point', rate2020: 1.5, rate2021: 1.7, rate2022: 1.9, rate2023: 2.1, rate2024: 2.3 }
  ];

  const chartConfigs = {
    sea_level: {
      title: 'Sea Level Rise Trends',
      subtitle: 'Monthly sea level measurements with predictions',
      data: seaLevelData,
      type: 'line',
      icon: 'TrendingUp'
    },
    storm_frequency: {
      title: 'Storm Frequency Analysis',
      subtitle: 'Annual storm patterns and severity distribution',
      data: stormFrequencyData,
      type: 'bar',
      icon: 'CloudRain'
    },
    pollution_levels: {
      title: 'Pollution Level Changes',
      subtitle: 'Monthly pollution indicators across different categories',
      data: pollutionLevelsData,
      type: 'area',
      icon: 'Droplets'
    },
    erosion_progression: {
      title: 'Coastal Erosion Progression',
      subtitle: 'Erosion rates by location over time (meters per year)',
      data: erosionProgressionData,
      type: 'line',
      icon: 'Mountain'
    }
  };

  const renderChart = () => {
    const config = chartConfigs?.[activeChart];
    
    switch (config?.type) {
      case 'line':
        if (activeChart === 'sea_level') {
          return (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={config?.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-popover)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Line type="monotone" dataKey="level" stroke="var(--color-primary)" strokeWidth={3} name="Current Level" />
                <Line type="monotone" dataKey="prediction" stroke="var(--color-warning)" strokeWidth={2} strokeDasharray="5 5" name="Predicted" />
                <Line type="monotone" dataKey="historical" stroke="var(--color-muted-foreground)" strokeWidth={2} name="Historical Average" />
              </LineChart>
            </ResponsiveContainer>
          );
        } else {
          return (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={config?.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="location" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-popover)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Line type="monotone" dataKey="rate2020" stroke="var(--color-muted-foreground)" strokeWidth={2} name="2020" />
                <Line type="monotone" dataKey="rate2021" stroke="var(--color-secondary)" strokeWidth={2} name="2021" />
                <Line type="monotone" dataKey="rate2022" stroke="var(--color-warning)" strokeWidth={2} name="2022" />
                <Line type="monotone" dataKey="rate2023" stroke="var(--color-primary)" strokeWidth={2} name="2023" />
                <Line type="monotone" dataKey="rate2024" stroke="var(--color-destructive)" strokeWidth={3} name="2024" />
              </LineChart>
            </ResponsiveContainer>
          );
        }
      
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={config?.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="year" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-popover)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Bar dataKey="storms" fill="var(--color-primary)" name="Total Storms" />
              <Bar dataKey="severe" fill="var(--color-warning)" name="Severe Storms" />
              <Bar dataKey="category5" fill="var(--color-destructive)" name="Category 5" />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={config?.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-popover)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Area type="monotone" dataKey="nitrogen" stackId="1" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.6} name="Nitrogen" />
              <Area type="monotone" dataKey="phosphorus" stackId="1" stroke="var(--color-secondary)" fill="var(--color-secondary)" fillOpacity={0.6} name="Phosphorus" />
              <Area type="monotone" dataKey="microplastics" stackId="1" stroke="var(--color-warning)" fill="var(--color-warning)" fillOpacity={0.6} name="Microplastics" />
              <Area type="monotone" dataKey="oilSpills" stackId="1" stroke="var(--color-destructive)" fill="var(--color-destructive)" fillOpacity={0.6} name="Oil Spills" />
            </AreaChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Chart Selection Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-border pb-4">
        {Object.entries(chartConfigs)?.map(([key, config]) => (
          <Button
            key={key}
            variant={activeChart === key ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveChart(key)}
            iconName={config?.icon}
            iconPosition="left"
            className="flex-shrink-0"
          >
            <span className="hidden sm:inline">{config?.title}</span>
            <span className="sm:hidden">{config?.icon}</span>
          </Button>
        ))}
      </div>
      {/* Chart Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-foreground">
            {chartConfigs?.[activeChart]?.title}
          </h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
            <Button variant="ghost" size="icon">
              <Icon name="MoreHorizontal" size={16} />
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {chartConfigs?.[activeChart]?.subtitle}
        </p>
      </div>
      {/* Chart Container */}
      <div className="w-full">
        {renderChart()}
      </div>
      {/* Chart Insights */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-warning mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Key Insights</h4>
            <p className="text-sm text-muted-foreground">
              {activeChart === 'sea_level' && "Sea levels show consistent upward trend with 15% increase over historical averages. Predictions indicate continued acceleration."}
              {activeChart === 'storm_frequency' && "Storm frequency has increased 33% since 2020, with more severe storms occurring in recent years."}
              {activeChart === 'pollution_levels' && "Microplastic pollution shows most concerning trend with 25% increase. Oil spill incidents peaked in summer months."}
              {activeChart === 'erosion_progression' && "East Shore shows highest erosion rates at 4.4m/year. All locations show accelerating erosion patterns."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendAnalysisCharts;