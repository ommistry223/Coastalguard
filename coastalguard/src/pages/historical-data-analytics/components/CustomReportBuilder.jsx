import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';


const CustomReportBuilder = () => {
  const [reportConfig, setReportConfig] = useState({
    name: '',
    description: '',
    schedule: 'manual',
    format: 'pdf',
    recipients: [],
    sections: [],
    dateRange: { start: '2024-01-01', end: '2024-09-01' },
    filters: {
      threatTypes: [],
      regions: [],
      severityLevels: []
    }
  });

  const [draggedItem, setDraggedItem] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const availableSections = [
    { id: 'executive_summary', name: 'Executive Summary', icon: 'FileText', description: 'High-level overview and key findings' },
    { id: 'threat_analysis', name: 'Threat Analysis', icon: 'AlertTriangle', description: 'Detailed threat pattern analysis' },
    { id: 'trend_charts', name: 'Trend Charts', icon: 'TrendingUp', description: 'Visual trend analysis and graphs' },
    { id: 'geographic_analysis', name: 'Geographic Analysis', icon: 'Map', description: 'Regional threat distribution' },
    { id: 'response_metrics', name: 'Response Metrics', icon: 'Clock', description: 'Emergency response performance' },
    { id: 'economic_impact', name: 'Economic Impact', icon: 'DollarSign', description: 'Financial impact assessment' },
    { id: 'recommendations', name: 'Recommendations', icon: 'Lightbulb', description: 'Strategic recommendations' },
    { id: 'data_appendix', name: 'Data Appendix', icon: 'Database', description: 'Raw data tables and sources' }
  ];

  const scheduleOptions = [
    { value: 'manual', label: 'Manual Generation' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' }
  ];

  const formatOptions = [
    { value: 'pdf', label: 'PDF Document' },
    { value: 'excel', label: 'Excel Workbook' },
    { value: 'powerpoint', label: 'PowerPoint Presentation' },
    { value: 'html', label: 'HTML Report' }
  ];

  const threatTypeOptions = [
    { value: 'storm_surge', label: 'Storm Surge' },
    { value: 'coastal_erosion', label: 'Coastal Erosion' },
    { value: 'sea_level_rise', label: 'Sea Level Rise' },
    { value: 'pollution', label: 'Water Pollution' },
    { value: 'algal_bloom', label: 'Algal Blooms' },
    { value: 'cyclonic_activity', label: 'Cyclonic Activity' }
  ];

  const regionOptions = [
    { value: 'north_coast', label: 'North Coast Region' },
    { value: 'south_coast', label: 'South Coast Region' },
    { value: 'east_coast', label: 'East Coast Region' },
    { value: 'west_coast', label: 'West Coast Region' }
  ];

  const severityOptions = [
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const handleDragStart = (e, section) => {
    setDraggedItem(section);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    if (draggedItem && !reportConfig?.sections?.find(s => s?.id === draggedItem?.id)) {
      setReportConfig(prev => ({
        ...prev,
        sections: [...prev?.sections, draggedItem]
      }));
    }
    setDraggedItem(null);
  };

  const removeSectionFromReport = (sectionId) => {
    setReportConfig(prev => ({
      ...prev,
      sections: prev?.sections?.filter(s => s?.id !== sectionId)
    }));
  };

  const moveSectionUp = (index) => {
    if (index > 0) {
      const newSections = [...reportConfig?.sections];
      [newSections[index], newSections[index - 1]] = [newSections?.[index - 1], newSections?.[index]];
      setReportConfig(prev => ({ ...prev, sections: newSections }));
    }
  };

  const moveSectionDown = (index) => {
    if (index < reportConfig?.sections?.length - 1) {
      const newSections = [...reportConfig?.sections];
      [newSections[index], newSections[index + 1]] = [newSections?.[index + 1], newSections?.[index]];
      setReportConfig(prev => ({ ...prev, sections: newSections }));
    }
  };

  const generateReport = () => {
    console.log('Generating report with config:', reportConfig);
    // Mock report generation
    alert('Report generation started! You will receive an email when it\'s ready.');
  };

  const saveTemplate = () => {
    console.log('Saving report template:', reportConfig);
    alert('Report template saved successfully!');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="mb-4 lg:mb-0">
          <h3 className="text-xl font-semibold text-foreground mb-2">Custom Report Builder</h3>
          <p className="text-sm text-muted-foreground">
            Create customized reports with drag-and-drop sections and automated scheduling
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsPreviewOpen(true)}>
            Preview
          </Button>
          <Button variant="outline" size="sm" onClick={saveTemplate}>
            Save Template
          </Button>
          <Button variant="default" size="sm" onClick={generateReport}>
            Generate Report
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Configuration */}
        <div className="lg:col-span-1 space-y-6">
          {/* Basic Settings */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-foreground">Report Settings</h4>
            
            <Input
              label="Report Name"
              placeholder="Enter report name..."
              value={reportConfig?.name}
              onChange={(e) => setReportConfig(prev => ({ ...prev, name: e?.target?.value }))}
            />
            
            <Input
              label="Description"
              placeholder="Brief description..."
              value={reportConfig?.description}
              onChange={(e) => setReportConfig(prev => ({ ...prev, description: e?.target?.value }))}
            />
            
            <Select
              label="Schedule"
              options={scheduleOptions}
              value={reportConfig?.schedule}
              onChange={(value) => setReportConfig(prev => ({ ...prev, schedule: value }))}
            />
            
            <Select
              label="Format"
              options={formatOptions}
              value={reportConfig?.format}
              onChange={(value) => setReportConfig(prev => ({ ...prev, format: value }))}
            />
          </div>

          {/* Date Range */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-foreground">Date Range</h4>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Start Date"
                type="date"
                value={reportConfig?.dateRange?.start}
                onChange={(e) => setReportConfig(prev => ({
                  ...prev,
                  dateRange: { ...prev?.dateRange, start: e?.target?.value }
                }))}
              />
              <Input
                label="End Date"
                type="date"
                value={reportConfig?.dateRange?.end}
                onChange={(e) => setReportConfig(prev => ({
                  ...prev,
                  dateRange: { ...prev?.dateRange, end: e?.target?.value }
                }))}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-foreground">Filters</h4>
            
            <Select
              label="Threat Types"
              multiple
              searchable
              clearable
              options={threatTypeOptions}
              value={reportConfig?.filters?.threatTypes}
              onChange={(value) => setReportConfig(prev => ({
                ...prev,
                filters: { ...prev?.filters, threatTypes: value }
              }))}
            />
            
            <Select
              label="Regions"
              multiple
              searchable
              clearable
              options={regionOptions}
              value={reportConfig?.filters?.regions}
              onChange={(value) => setReportConfig(prev => ({
                ...prev,
                filters: { ...prev?.filters, regions: value }
              }))}
            />
            
            <Select
              label="Severity Levels"
              multiple
              clearable
              options={severityOptions}
              value={reportConfig?.filters?.severityLevels}
              onChange={(value) => setReportConfig(prev => ({
                ...prev,
                filters: { ...prev?.filters, severityLevels: value }
              }))}
            />
          </div>
        </div>

        {/* Report Builder */}
        <div className="lg:col-span-2 space-y-6">
          {/* Available Sections */}
          <div>
            <h4 className="text-lg font-medium text-foreground mb-4">Available Sections</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {availableSections?.map((section) => (
                <div
                  key={section?.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, section)}
                  className={`p-3 border border-border rounded-lg cursor-move hover:bg-muted/50 transition-colors ${
                    reportConfig?.sections?.find(s => s?.id === section?.id) ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={section?.icon} size={20} className="text-primary" />
                    <div className="flex-1">
                      <h5 className="text-sm font-medium text-foreground">{section?.name}</h5>
                      <p className="text-xs text-muted-foreground">{section?.description}</p>
                    </div>
                    <Icon name="GripVertical" size={16} className="text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Report Structure */}
          <div>
            <h4 className="text-lg font-medium text-foreground mb-4">Report Structure</h4>
            <div
              className="min-h-[300px] p-4 border-2 border-dashed border-border rounded-lg"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {reportConfig?.sections?.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Icon name="FileText" size={48} className="text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Drag sections here to build your report
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {reportConfig?.sections?.map((section, index) => (
                    <div
                      key={section?.id}
                      className="flex items-center justify-between p-3 bg-muted/50 border border-border rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <Icon name="GripVertical" size={16} className="text-muted-foreground cursor-move" />
                        <Icon name={section?.icon} size={18} className="text-primary" />
                        <div>
                          <h5 className="text-sm font-medium text-foreground">{section?.name}</h5>
                          <p className="text-xs text-muted-foreground">{section?.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => moveSectionUp(index)}
                          disabled={index === 0}
                          className="h-8 w-8"
                        >
                          <Icon name="ChevronUp" size={14} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => moveSectionDown(index)}
                          disabled={index === reportConfig?.sections?.length - 1}
                          className="h-8 w-8"
                        >
                          <Icon name="ChevronDown" size={14} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeSectionFromReport(section?.id)}
                          className="h-8 w-8 text-destructive hover:text-destructive"
                        >
                          <Icon name="X" size={14} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Report Preview */}
          {reportConfig?.sections?.length > 0 && (
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Eye" size={18} className="text-primary" />
                <h4 className="text-sm font-medium text-foreground">Report Preview</h4>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Report Name: {reportConfig?.name || 'Untitled Report'}</p>
                <p>Sections: {reportConfig?.sections?.length}</p>
                <p>Schedule: {scheduleOptions?.find(s => s?.value === reportConfig?.schedule)?.label}</p>
                <p>Format: {formatOptions?.find(f => f?.value === reportConfig?.format)?.label}</p>
                <p>Date Range: {reportConfig?.dateRange?.start} to {reportConfig?.dateRange?.end}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomReportBuilder;