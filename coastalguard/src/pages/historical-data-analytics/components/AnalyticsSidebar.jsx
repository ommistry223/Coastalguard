import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalyticsSidebar = () => {
  const [activeSection, setActiveSection] = useState('summary');

  // Mock summary statistics
  const summaryStats = {
    totalIncidents: 1247,
    avgResponseTime: '14.2 minutes',
    totalEconomicLoss: 45200000,
    threatsResolved: 1189,
    activeMonitoring: 58,
    criticalAlerts: 12,
    dataAccuracy: 94.8,
    systemUptime: 99.7
  };

  // Mock notable events
  const notableEvents = [
    {
      id: 1,
      date: '2024-08-22',
      title: 'Major Algal Bloom Event',
      severity: 'Critical',
      impact: 'High',
      description: 'Extensive algal bloom affecting 28.5 km² of coastal area with significant marine life impact.',
      economicLoss: 5200000
    },
    {
      id: 2,
      date: '2024-08-15',
      title: 'Category 4 Cyclone Approach',
      severity: 'Critical',
      impact: 'Very High',
      description: 'Cyclonic activity with sustained winds of 150+ mph affecting coastal highway infrastructure.',
      economicLoss: 8900000
    },
    {
      id: 3,
      date: '2024-07-28',
      title: 'Industrial Pollution Incident',
      severity: 'High',
      impact: 'Medium',
      description: 'Chemical spill from industrial facility affecting 12.1 km² of marine environment.',
      economicLoss: 1800000
    }
  ];

  // Mock AI/ML predictions
  const predictions = [
    {
      type: 'Sea Level Rise',
      prediction: '+15cm by 2025',
      confidence: 87,
      trend: 'increasing',
      impact: 'High'
    },
    {
      type: 'Storm Frequency',
      prediction: '+22% increase',
      confidence: 92,
      trend: 'increasing',
      impact: 'Critical'
    },
    {
      type: 'Erosion Rate',
      prediction: '3.2m/year avg',
      confidence: 78,
      trend: 'stable',
      impact: 'Medium'
    },
    {
      type: 'Pollution Levels',
      prediction: '-8% improvement',
      confidence: 84,
      trend: 'decreasing',
      impact: 'Low'
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(amount);
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'text-destructive';
      case 'high': return 'text-warning';
      case 'medium': return 'text-primary';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return 'TrendingUp';
      case 'decreasing': return 'TrendingDown';
      case 'stable': return 'Minus';
      default: return 'Activity';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'increasing': return 'text-destructive';
      case 'decreasing': return 'text-success';
      case 'stable': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const renderSummarySection = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-foreground">{summaryStats?.totalIncidents?.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground">Total Incidents</div>
        </div>
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-success">{summaryStats?.threatsResolved}</div>
          <div className="text-xs text-muted-foreground">Resolved</div>
        </div>
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-warning">{summaryStats?.activeMonitoring}</div>
          <div className="text-xs text-muted-foreground">Monitoring</div>
        </div>
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-destructive">{summaryStats?.criticalAlerts}</div>
          <div className="text-xs text-muted-foreground">Critical</div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Avg Response Time</span>
          <span className="text-sm font-medium text-foreground">{summaryStats?.avgResponseTime}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Economic Impact</span>
          <span className="text-sm font-medium text-foreground">{formatCurrency(summaryStats?.totalEconomicLoss)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Data Accuracy</span>
          <span className="text-sm font-medium text-success">{summaryStats?.dataAccuracy}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">System Uptime</span>
          <span className="text-sm font-medium text-success">{summaryStats?.systemUptime}%</span>
        </div>
      </div>
    </div>
  );

  const renderEventsSection = () => (
    <div className="space-y-3">
      {notableEvents?.map((event) => (
        <div key={event?.id} className="p-3 bg-muted/50 rounded-lg">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h4 className="text-sm font-medium text-foreground mb-1">{event?.title}</h4>
              <p className="text-xs text-muted-foreground mb-2">{event?.description}</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{event?.date}</span>
            <span className={`font-medium ${getSeverityColor(event?.severity)}`}>
              {event?.severity}
            </span>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            Impact: {formatCurrency(event?.economicLoss)}
          </div>
        </div>
      ))}
    </div>
  );

  const renderPredictionsSection = () => (
    <div className="space-y-3">
      {predictions?.map((prediction, index) => (
        <div key={index} className="p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-foreground">{prediction?.type}</h4>
            <Icon 
              name={getTrendIcon(prediction?.trend)} 
              size={16} 
              className={getTrendColor(prediction?.trend)} 
            />
          </div>
          <div className="text-lg font-bold text-foreground mb-1">
            {prediction?.prediction}
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              Confidence: {prediction?.confidence}%
            </span>
            <span className={`font-medium ${getSeverityColor(prediction?.impact)}`}>
              {prediction?.impact} Impact
            </span>
          </div>
          <div className="mt-2 w-full bg-muted rounded-full h-1">
            <div 
              className="bg-primary h-1 rounded-full transition-all duration-300"
              style={{ width: `${prediction?.confidence}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );

  const sidebarSections = [
    { id: 'summary', label: 'Summary', icon: 'BarChart3' },
    { id: 'events', label: 'Notable Events', icon: 'Calendar' },
    { id: 'predictions', label: 'AI Predictions', icon: 'Brain' }
  ];

  return (
    <div className="w-full lg:w-80 bg-card border border-border rounded-lg p-4">
      {/* Section Navigation */}
      <div className="flex lg:flex-col gap-1 mb-4 overflow-x-auto lg:overflow-x-visible">
        {sidebarSections?.map((section) => (
          <Button
            key={section?.id}
            variant={activeSection === section?.id ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveSection(section?.id)}
            iconName={section?.icon}
            iconPosition="left"
            className="flex-shrink-0 lg:w-full lg:justify-start"
          >
            {section?.label}
          </Button>
        ))}
      </div>
      {/* Section Content */}
      <div className="min-h-[400px]">
        {activeSection === 'summary' && renderSummarySection()}
        {activeSection === 'events' && renderEventsSection()}
        {activeSection === 'predictions' && renderPredictionsSection()}
      </div>
      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="space-y-2">
          <Button variant="outline" size="sm" iconName="Download" className="w-full">
            Export Report
          </Button>
          <Button variant="outline" size="sm" iconName="Share" className="w-full">
            Share Analysis
          </Button>
          <Button variant="ghost" size="sm" iconName="Settings" className="w-full">
            Customize Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSidebar;