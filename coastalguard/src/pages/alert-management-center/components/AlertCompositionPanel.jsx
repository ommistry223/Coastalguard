import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AlertCompositionPanel = ({ onAlertCreate, templates }) => {
  const [alertData, setAlertData] = useState({
    threatType: '',
    severity: '',
    title: '',
    message: '',
    templateId: '',
    customMessage: '',
    estimatedAffected: 0,
    channels: []
  });

  const [characterCount, setCharacterCount] = useState(0);
  const [showTemplates, setShowTemplates] = useState(false);

  const threatTypes = [
    { value: 'storm_surge', label: 'Storm Surge', icon: 'Waves' },
    { value: 'coastal_erosion', label: 'Coastal Erosion', icon: 'Mountain' },
    { value: 'pollution', label: 'Pollution Event', icon: 'AlertTriangle' },
    { value: 'cyclone', label: 'Cyclonic Activity', icon: 'Wind' },
    { value: 'sea_level', label: 'Sea Level Rise', icon: 'TrendingUp' },
    { value: 'algal_bloom', label: 'Algal Bloom', icon: 'Droplets' },
    { value: 'illegal_activity', label: 'Illegal Activity', icon: 'Shield' },
    { value: 'tsunami', label: 'Tsunami Warning', icon: 'Zap' }
  ];

  const severityLevels = [
    { value: 'critical', label: 'Critical', color: 'text-destructive', bgColor: 'bg-destructive/10' },
    { value: 'high', label: 'High', color: 'text-warning', bgColor: 'bg-warning/10' },
    { value: 'moderate', label: 'Moderate', color: 'text-accent', bgColor: 'bg-accent/10' },
    { value: 'low', label: 'Low', color: 'text-success', bgColor: 'bg-success/10' }
  ];

  const communicationChannels = [
    { id: 'sms', label: 'SMS', icon: 'MessageSquare', available: true },
    { id: 'push', label: 'Push Notifications', icon: 'Bell', available: true },
    { id: 'web', label: 'Web Alerts', icon: 'Globe', available: true },
    { id: 'broadcast', label: 'Community Broadcasting', icon: 'Radio', available: true },
    { id: 'email', label: 'Email', icon: 'Mail', available: false }
  ];

  const handleInputChange = (field, value) => {
    setAlertData(prev => ({
      ...prev,
      [field]: value
    }));

    if (field === 'customMessage') {
      setCharacterCount(value?.length);
    }
  };

  const handleTemplateSelect = (template) => {
    setAlertData(prev => ({
      ...prev,
      templateId: template?.id,
      title: template?.title,
      customMessage: template?.message,
      threatType: template?.threatType,
      severity: template?.severity
    }));
    setCharacterCount(template?.message?.length);
    setShowTemplates(false);
  };

  const handleChannelToggle = (channelId) => {
    setAlertData(prev => ({
      ...prev,
      channels: prev?.channels?.includes(channelId)
        ? prev?.channels?.filter(id => id !== channelId)
        : [...prev?.channels, channelId]
    }));
  };

  const handleCreateAlert = () => {
    if (!alertData?.threatType || !alertData?.severity || !alertData?.customMessage?.trim()) {
      return;
    }

    const newAlert = {
      ...alertData,
      id: `alert_${Date.now()}`,
      createdAt: new Date(),
      status: 'draft',
      author: 'Emergency Coordinator'
    };

    onAlertCreate(newAlert);
    
    // Reset form
    setAlertData({
      threatType: '',
      severity: '',
      title: '',
      message: '',
      templateId: '',
      customMessage: '',
      estimatedAffected: 0,
      channels: []
    });
    setCharacterCount(0);
  };

  const selectedSeverity = severityLevels?.find(s => s?.value === alertData?.severity);
  const selectedThreat = threatTypes?.find(t => t?.value === alertData?.threatType);

  return (
    <div className="bg-card border border-border rounded-lg p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Create Alert
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowTemplates(!showTemplates)}
          iconName="FileText"
          iconPosition="left"
        >
          Templates
        </Button>
      </div>
      {/* Template Selection */}
      {showTemplates && (
        <div className="mb-6 p-4 bg-muted rounded-lg">
          <h3 className="text-sm font-medium text-foreground mb-3">Quick Templates</h3>
          <div className="space-y-2">
            {templates?.slice(0, 3)?.map((template) => (
              <button
                key={template?.id}
                onClick={() => handleTemplateSelect(template)}
                className="w-full text-left p-3 bg-card border border-border rounded-md hover:bg-muted transition-colors duration-200"
              >
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name={template?.icon} size={16} />
                  <span className="text-sm font-medium text-foreground">{template?.title}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    severityLevels?.find(s => s?.value === template?.severity)?.bgColor
                  } ${severityLevels?.find(s => s?.value === template?.severity)?.color}`}>
                    {template?.severity}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {template?.message}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="space-y-6">
        {/* Threat Type Selection */}
        <div>
          <Select
            label="Threat Type"
            placeholder="Select threat type"
            options={threatTypes?.map(type => ({
              value: type?.value,
              label: type?.label
            }))}
            value={alertData?.threatType}
            onChange={(value) => handleInputChange('threatType', value)}
            required
          />
        </div>

        {/* Severity Level */}
        <div>
          <Select
            label="Severity Level"
            placeholder="Select severity"
            options={severityLevels?.map(level => ({
              value: level?.value,
              label: level?.label
            }))}
            value={alertData?.severity}
            onChange={(value) => handleInputChange('severity', value)}
            required
          />
          {selectedSeverity && (
            <div className={`mt-2 p-2 rounded-md ${selectedSeverity?.bgColor}`}>
              <p className={`text-xs font-medium ${selectedSeverity?.color}`}>
                {selectedSeverity?.value === 'critical' && 'Immediate action required - Life threatening situation'}
                {selectedSeverity?.value === 'high' && 'Urgent attention needed - Significant risk present'}
                {selectedSeverity?.value === 'moderate' && 'Caution advised - Monitor situation closely'}
                {selectedSeverity?.value === 'low' && 'Awareness level - Minimal immediate risk'}
              </p>
            </div>
          )}
        </div>

        {/* Alert Title */}
        <Input
          label="Alert Title"
          type="text"
          placeholder="Brief descriptive title"
          value={alertData?.title}
          onChange={(e) => handleInputChange('title', e?.target?.value)}
          maxLength={100}
        />

        {/* Message Composition */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Alert Message
          </label>
          <textarea
            value={alertData?.customMessage}
            onChange={(e) => handleInputChange('customMessage', e?.target?.value)}
            placeholder="Enter your alert message here..."
            className="w-full h-32 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
            maxLength={160}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-muted-foreground">
              SMS compatible (160 chars max)
            </span>
            <span className={`text-xs font-medium ${
              characterCount > 160 ? 'text-destructive' : 'text-muted-foreground'
            }`}>
              {characterCount}/160
            </span>
          </div>
        </div>

        {/* Communication Channels */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Delivery Channels
          </label>
          <div className="grid grid-cols-2 gap-3">
            {communicationChannels?.map((channel) => (
              <button
                key={channel?.id}
                onClick={() => channel?.available && handleChannelToggle(channel?.id)}
                disabled={!channel?.available}
                className={`p-3 border rounded-lg transition-all duration-200 ${
                  alertData?.channels?.includes(channel?.id)
                    ? 'border-primary bg-primary/10 text-primary'
                    : channel?.available
                    ? 'border-border bg-card text-foreground hover:bg-muted'
                    : 'border-border bg-muted text-muted-foreground cursor-not-allowed'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon name={channel?.icon} size={16} />
                  <span className="text-sm font-medium">{channel?.label}</span>
                </div>
                {!channel?.available && (
                  <span className="text-xs text-muted-foreground mt-1 block">
                    Unavailable
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleCreateAlert}
            disabled={!alertData?.threatType || !alertData?.severity || !alertData?.customMessage?.trim()}
            iconName="Send"
            iconPosition="left"
            className="flex-1"
          >
            Create Alert
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setAlertData({
                threatType: '',
                severity: '',
                title: '',
                message: '',
                templateId: '',
                customMessage: '',
                estimatedAffected: 0,
                channels: []
              });
              setCharacterCount(0);
            }}
            iconName="RotateCcw"
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AlertCompositionPanel;