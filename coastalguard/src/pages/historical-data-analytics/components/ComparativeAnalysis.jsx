import React, { useState } from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ComparativeAnalysis = () => {
  const [comparisonType, setComparisonType] = useState('regions');
  const [selectedMetric, setSelectedMetric] = useState('threat_frequency');

  const regionComparisonData = [
    { 
      period: 'Q1 2024', 
      northCoast: 45, 
      southCoast: 32, 
      eastCoast: 58, 
      westCoast: 41,
      avgSeverity: 6.2
    },
    { 
      period: 'Q2 2024', 
      northCoast: 52, 
      southCoast: 38, 
      eastCoast: 64, 
      westCoast: 47,
      avgSeverity: 6.8
    },
    { 
      period: 'Q3 2024', 
      northCoast: 48, 
      southCoast: 35, 
      eastCoast: 61, 
      westCoast: 44,
      avgSeverity: 7.1
    }
  ];

  const timeComparisonData = [
    { 
      month: 'Jan', 
      current2024: 42, 
      previous2023: 38, 
      historical: 35,
      improvement: 8
    },
    { 
      month: 'Feb', 
      current2024: 45, 
      previous2023: 41, 
      historical: 37,
      improvement: 12
    },
    { 
      month: 'Mar', 
      current2024: 48, 
      previous2023: 44, 
      historical: 39,
      improvement: 15
    },
    { 
      month: 'Apr', 
      current2024: 52, 
      previous2023: 47, 
      historical: 42,
      improvement: 18
    },
    { 
      month: 'May', 
      current2024: 55, 
      previous2023: 50, 
      historical: 45,
      improvement: 22
    },
    { 
      month: 'Jun', 
      current2024: 58, 
      previous2023: 53, 
      historical: 48,
      improvement: 25
    }
  ];

  const comparisonTypeOptions = [
    { value: 'regions', label: 'Regional Comparison' },
    { value: 'time_periods', label: 'Time Period Comparison' },
    { value: 'threat_types', label: 'Threat Type Comparison' }
  ];

  const metricOptions = [
    { value: 'threat_frequency', label: 'Threat Frequency' },
    { value: 'severity_index', label: 'Severity Index' },
    { value: 'response_time', label: 'Response Time' },
    { value: 'impact_assessment', label: 'Impact Assessment' }
  ];

  const renderComparisonChart = () => {
    if (comparisonType === 'regions') {
      return (
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={regionComparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="period" stroke="var(--color-muted-foreground)" />
            <YAxis yAxisId="left" stroke="var(--color-muted-foreground)" />
            <YAxis yAxisId="right" orientation="right" stroke="var(--color-muted-foreground)" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--color-popover)', 
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }} 
            />
            <Legend />
            <Bar yAxisId="left" dataKey="northCoast" fill="var(--color-primary)" name="North Coast" />
            <Bar yAxisId="left" dataKey="southCoast" fill="var(--color-secondary)" name="South Coast" />
            <Bar yAxisId="left" dataKey="eastCoast" fill="var(--color-warning)" name="East Coast" />
            <Bar yAxisId="left" dataKey="westCoast" fill="var(--color-accent)" name="West Coast" />
            <Line yAxisId="right" type="monotone" dataKey="avgSeverity" stroke="var(--color-destructive)" strokeWidth={3} name="Avg Severity" />
          </ComposedChart>
        </ResponsiveContainer>
      );
    } else {
      return (
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={timeComparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
            <YAxis yAxisId="left" stroke="var(--color-muted-foreground)" />
            <YAxis yAxisId="right" orientation="right" stroke="var(--color-muted-foreground)" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--color-popover)', 
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }} 
            />
            <Legend />
            <Bar yAxisId="left" dataKey="current2024" fill="var(--color-primary)" name="2024 Current" />
            <Bar yAxisId="left" dataKey="previous2023" fill="var(--color-secondary)" name="2023 Previous" />
            <Bar yAxisId="left" dataKey="historical" fill="var(--color-muted)" name="Historical Average" />
            <Line yAxisId="right" type="monotone" dataKey="improvement" stroke="var(--color-success)" strokeWidth={3} name="% Improvement" />
          </ComposedChart>
        </ResponsiveContainer>
      );
    }
  };

  const getComparisonInsights = () => {
    if (comparisonType === 'regions') {
      return {
        title: "Regional Performance Analysis",
        insights: [
          "East Coast shows highest threat frequency with 61 incidents in Q3",
          "North Coast demonstrates most improvement in response capabilities",
          "West Coast maintains most stable threat patterns",
          "Overall severity trending upward across all regions"
        ]
      };
    } else {
      return {
        title: "Temporal Trend Analysis",
        insights: [
          "2024 shows 22% improvement in threat detection over 2023",
          "Response times have decreased by average 15% year-over-year",
          "Seasonal patterns indicate peak activity in summer months",
          "Historical comparison shows significant progress in preparedness"
        ]
      };
    }
  };

  const insights = getComparisonInsights();

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header and Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="mb-4 lg:mb-0">
          <h3 className="text-xl font-semibold text-foreground mb-2">Comparative Analysis</h3>
          <p className="text-sm text-muted-foreground">
            Side-by-side comparison of coastal threat patterns and response metrics
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Select
            placeholder="Comparison Type"
            options={comparisonTypeOptions}
            value={comparisonType}
            onChange={setComparisonType}
            className="w-full sm:w-48"
          />
          <Select
            placeholder="Select Metric"
            options={metricOptions}
            value={selectedMetric}
            onChange={setSelectedMetric}
            className="w-full sm:w-48"
          />
        </div>
      </div>
      {/* Chart Container */}
      <div className="mb-6">
        {renderComparisonChart()}
      </div>
      {/* Comparison Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Key Insights */}
        <div className="p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="TrendingUp" size={18} className="text-primary" />
            <h4 className="font-medium text-foreground">{insights?.title}</h4>
          </div>
          <ul className="space-y-2">
            {insights?.insights?.map((insight, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                <Icon name="ArrowRight" size={14} className="mt-0.5 text-primary flex-shrink-0" />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Performance Metrics */}
        <div className="p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="BarChart3" size={18} className="text-secondary" />
            <h4 className="font-medium text-foreground">Performance Metrics</h4>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Best Performing Region</span>
              <span className="text-sm font-medium text-foreground">North Coast</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Highest Risk Area</span>
              <span className="text-sm font-medium text-destructive">East Coast</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Overall Improvement</span>
              <span className="text-sm font-medium text-success">+18.5%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Data Confidence</span>
              <span className="text-sm font-medium text-foreground">94.2%</span>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-border">
        <Button variant="outline" size="sm" iconName="Download">
          Export Comparison
        </Button>
        <Button variant="outline" size="sm" iconName="Share">
          Share Analysis
        </Button>
        <Button variant="ghost" size="sm" iconName="Settings">
          Customize View
        </Button>
      </div>
    </div>
  );
};

export default ComparativeAnalysis;