import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AlertTemplateLibrary = ({ onTemplateSelect, onTemplateCreate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTemplate, setNewTemplate] = useState({
    title: '',
    message: '',
    threatType: '',
    severity: '',
    category: '',
    language: 'en'
  });

  const templateCategories = [
    { id: 'all', label: 'All Templates', icon: 'FileText' },
    { id: 'weather', label: 'Weather Events', icon: 'Cloud' },
    { id: 'marine', label: 'Marine Hazards', icon: 'Waves' },
    { id: 'environmental', label: 'Environmental', icon: 'Leaf' },
    { id: 'security', label: 'Security', icon: 'Shield' },
    { id: 'infrastructure', label: 'Infrastructure', icon: 'Building' }
  ];

  const mockTemplates = [
    {
      id: 'template_001',
      title: 'Storm Surge Warning - Critical',
      message: `CRITICAL STORM SURGE WARNING: Dangerous storm surge of 8-12 feet expected along the coast within the next 2 hours. Evacuate immediately to higher ground. Do not attempt to drive through flooded areas. Seek shelter in sturdy buildings above the second floor.`,
      threatType: 'storm_surge',
      severity: 'critical',
      category: 'weather',
      language: 'en',
      icon: 'Waves',
      usageCount: 45,
      lastUsed: new Date(Date.now() - 86400000 * 2),
      approved: true
    },
    {
      id: 'template_002',
      title: 'Coastal Erosion Advisory',
      message: `COASTAL EROSION ADVISORY: Accelerated erosion detected along the shoreline. Beach access restricted. Avoid cliff areas and unstable coastal structures. Monitor local conditions and follow evacuation orders if issued.`,
      threatType: 'coastal_erosion',
      severity: 'moderate',
      category: 'environmental',
      language: 'en',
      icon: 'Mountain',
      usageCount: 23,
      lastUsed: new Date(Date.now() - 86400000 * 7),
      approved: true
    },
    {
      id: 'template_003',
      title: 'Pollution Spill Alert',
      message: `POLLUTION ALERT: Chemical spill detected in coastal waters. Avoid contact with water and marine life. Do not consume fish from affected areas. Report any unusual odors or wildlife distress to authorities immediately.`,
      threatType: 'pollution',
      severity: 'high',
      category: 'environmental',
      language: 'en',
      icon: 'AlertTriangle',
      usageCount: 12,
      lastUsed: new Date(Date.now() - 86400000 * 14),
      approved: true
    },
    {
      id: 'template_004',
      title: 'Cyclone Approach Warning',
      message: `CYCLONE WARNING: Category 3 cyclone approaching within 24 hours. Secure all outdoor items, stock emergency supplies, and prepare for power outages. Follow evacuation orders from local authorities.`,
      threatType: 'cyclone',
      severity: 'critical',
      category: 'weather',
      language: 'en',
      icon: 'Wind',
      usageCount: 31,
      lastUsed: new Date(Date.now() - 86400000 * 30),
      approved: true
    },
    {
      id: 'template_005',
      title: 'Algal Bloom Health Advisory',
      message: `HEALTH ADVISORY: Harmful algal bloom detected in coastal waters. Avoid swimming, fishing, and water sports. Keep pets away from affected areas. Seek medical attention if experiencing respiratory issues after water contact.`,
      threatType: 'algal_bloom',
      severity: 'moderate',
      category: 'environmental',
      language: 'en',
      icon: 'Droplets',
      usageCount: 18,
      lastUsed: new Date(Date.now() - 86400000 * 5),
      approved: true
    },
    {
      id: 'template_006',
      title: 'Illegal Fishing Activity Alert',
      message: `SECURITY ALERT: Illegal fishing activity detected in protected marine areas. Coast Guard units dispatched. Report suspicious vessels to authorities. Avoid the area until further notice.`,
      threatType: 'illegal_activity',
      severity: 'moderate',
      category: 'security',
      language: 'en',
      icon: 'Shield',
      usageCount: 8,
      lastUsed: new Date(Date.now() - 86400000 * 3),
      approved: true
    }
  ];

  const filteredTemplates = mockTemplates?.filter(template => {
    const matchesSearch = template?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         template?.message?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template?.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'high': return 'text-warning bg-warning/10 border-warning/20';
      case 'moderate': return 'text-accent bg-accent/10 border-accent/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const handleCreateTemplate = () => {
    if (!newTemplate?.title || !newTemplate?.message) return;

    const template = {
      ...newTemplate,
      id: `template_${Date.now()}`,
      usageCount: 0,
      lastUsed: null,
      approved: false,
      icon: 'FileText'
    };

    onTemplateCreate(template);
    setNewTemplate({
      title: '',
      message: '',
      threatType: '',
      severity: '',
      category: '',
      language: 'en'
    });
    setShowCreateForm(false);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Template Library
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowCreateForm(!showCreateForm)}
          iconName="Plus"
          iconPosition="left"
        >
          New Template
        </Button>
      </div>
      {/* Create Template Form */}
      {showCreateForm && (
        <div className="mb-6 p-4 bg-muted rounded-lg border">
          <h3 className="text-lg font-medium text-foreground mb-4">Create New Template</h3>
          <div className="space-y-4">
            <Input
              label="Template Title"
              type="text"
              placeholder="Enter template title"
              value={newTemplate?.title}
              onChange={(e) => setNewTemplate(prev => ({ ...prev, title: e?.target?.value }))}
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Template Message
              </label>
              <textarea
                value={newTemplate?.message}
                onChange={(e) => setNewTemplate(prev => ({ ...prev, message: e?.target?.value }))}
                placeholder="Enter template message..."
                className="w-full h-24 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                maxLength={300}
              />
            </div>
            <div className="flex space-x-3">
              <Button
                variant="default"
                onClick={handleCreateTemplate}
                disabled={!newTemplate?.title || !newTemplate?.message}
                iconName="Save"
                iconPosition="left"
              >
                Save Template
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowCreateForm(false)}
                iconName="X"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Search and Filter */}
      <div className="space-y-4 mb-6">
        <Input
          type="search"
          placeholder="Search templates..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
        />
        
        <div className="flex flex-wrap gap-2">
          {templateCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === category?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Templates Grid */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredTemplates?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Templates Found</h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          filteredTemplates?.map((template) => (
            <div
              key={template?.id}
              className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-all duration-200 cursor-pointer"
              onClick={() => onTemplateSelect(template)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Icon name={template?.icon} size={20} className="text-primary" />
                  <div>
                    <h4 className="text-sm font-medium text-foreground">{template?.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getSeverityColor(template?.severity)}`}>
                        {template?.severity}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {template?.category}
                      </span>
                      {template?.approved && (
                        <Icon name="CheckCircle" size={12} className="text-success" />
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">
                    {template?.usageCount} uses
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {template?.lastUsed 
                      ? `Last: ${template?.lastUsed?.toLocaleDateString()}`
                      : 'Never used'
                    }
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                {template?.message}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">
                    {template?.message?.length}/300 chars
                  </span>
                  <span className="text-xs text-muted-foreground">
                    SMS: {template?.message?.length <= 160 ? '✓' : '✗'}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onTemplateSelect(template);
                  }}
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  Use Template
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertTemplateLibrary;