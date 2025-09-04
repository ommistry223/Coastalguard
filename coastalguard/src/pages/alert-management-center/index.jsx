import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NavigationBreadcrumbs from '../../components/ui/NavigationBreadcrumbs';
import AlertStatusIndicator from '../../components/ui/AlertStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import ActiveAlertsPanel from './components/ActiveAlertsPanel';
import AlertCompositionPanel from './components/AlertCompositionPanel';
import AlertPreviewPanel from './components/AlertPreviewPanel';
import AlertTemplateLibrary from './components/AlertTemplateLibrary';
import RealTimeAlertForm from './components/RealTimeAlertForm';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import realtimeService from '../../services/realtimeService';
import * as supabase from '../../services/supabaseClient';

const AlertManagementCenter = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('compose');
  const [showRealTimeForm, setShowRealTimeForm] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock alert templates - can be moved to Supabase later
  const mockTemplates = [
    {
      id: 1,
      name: "Storm Surge Warning",
      category: "weather",
      severity: "critical",
      subject: "Storm Surge Warning for {{location}}",
      body: "A significant storm surge is expected to impact {{location}} within the next {{timeframe}}. Residents in coastal areas should take immediate precautions and consider evacuation if advised by local authorities."
    },
    {
      id: 2,
      name: "Coastal Flood Advisory",
      category: "weather",
      severity: "moderate",
      subject: "Coastal Flood Advisory for {{location}}",
      body: "Minor coastal flooding is expected in {{location}} due to {{cause}}. Residents in low-lying areas should be aware of potential impacts to property and travel."
    },
    {
      id: 3,
      name: "Marine Pollution Alert",
      category: "pollution",
      severity: "high",
      subject: "Marine Pollution Alert - {{location}}",
      body: "Elevated levels of {{pollutant}} have been detected in marine waters near {{location}}. Water activities should be avoided until further notice."
    }
  ];

  useEffect(() => {
    const initializeAlerts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [fetchedAlerts, fetchedTemplates] = await Promise.all([
            supabase.getAlerts(),
            // Templates are still mocked for now
            Promise.resolve(mockTemplates)
        ]);

        setAlerts(fetchedAlerts);
        setTemplates(fetchedTemplates);

      } catch (err) {
        console.error('Error initializing alerts:', err);
        setError('Failed to load alert data. Check Supabase connection.');
      } finally {
        setLoading(false);
      }
    };

    initializeAlerts();
  }, []);

  const handleSendRealTimeAlert = async (alertData) => {
    try {
      // 1. Save the alert to the database
      const newAlertFromDB = await supabase.createAlert({
        title: alertData.title,
        description: alertData.description,
        severity: alertData.severity,
        location: alertData.location
      });

      if (newAlertFromDB && newAlertFromDB.length > 0) {
        const persistedAlert = { ...newAlertFromDB[0], status: "active" };

        // 2. Send the persisted alert through the real-time service
        await realtimeService.sendAlert(persistedAlert);
      
        // 3. Add the new, persisted alert to the local state
        setAlerts(prev => [persistedAlert, ...prev]);
        setShowRealTimeForm(false);
      
        console.log('Alert sent and persisted successfully');
      } else {
          throw new Error('Failed to persist alert to the database.');
      }

    } catch (err) {
      console.error('Error sending alert:', err);
      throw new Error('Failed to send alert');
    }
  };

  const handleCreateTemplate = (templateData) => {
    const newTemplate = {
      id: Date.now(),
      ...templateData
    };
    setTemplates(prev => [newTemplate, ...prev]);
  };

  const handleDeleteTemplate = (templateId) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'active':
        return <ActiveAlertsPanel alerts={alerts} />;
      case 'compose':
        return <AlertCompositionPanel templates={templates} onCreateTemplate={handleCreateTemplate} />;
      case 'preview':
        return <AlertPreviewPanel />;
      case 'templates':
        return <AlertTemplateLibrary templates={templates} onDeleteTemplate={handleDeleteTemplate} />;
      default:
        return <AlertCompositionPanel templates={templates} onCreateTemplate={handleCreateTemplate} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader" size={48} className="animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-foreground">Loading alert management center...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Alert Management Center - CoastalGuard</title>
        <meta name="description" content="Comprehensive alert management system for coastal threat monitoring and emergency response coordination." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header 
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          sidebarExpanded={!sidebarCollapsed}
        />
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className={`pt-16 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'}`}>
          <div className="p-6">
            <NavigationBreadcrumbs />
            
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Alert Management Center</h1>
                <p className="text-muted-foreground">
                  Create, manage, and distribute coastal threat alerts and emergency notifications
                </p>
              </div>
              
              <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                <Button 
                  variant="default" 
                  onClick={() => setShowRealTimeForm(true)}
                >
                  <Icon name="Send" size={16} className="mr-2" />
                  Send Real-time Alert
                </Button>
                
                <AlertStatusIndicator position="header" />
              </div>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <div className="flex items-center">
                  <Icon name="AlertCircle" size={20} className="text-destructive mr-2" />
                  <span className="text-destructive">{error}</span>
                </div>
              </div>
            )}

            {/* Tab Navigation */}
            <div className="border-b border-border mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('compose')}
                  className={`py-3 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'compose'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                  }`}
                >
                  <Icon name="Edit3" size={16} className="inline mr-2" />
                  Compose Alert
                </button>
                <button
                  onClick={() => setActiveTab('active')}
                  className={`py-3 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'active'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                  }`}
                >
                  <Icon name="Bell" size={16} className="inline mr-2" />
                  Active Alerts
                </button>
                <button
                  onClick={() => setActiveTab('templates')}
                  className={`py-3 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'templates'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                  }`}
                >
                  <Icon name="FileText" size={16} className="inline mr-2" />
                  Template Library
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            {renderTabContent()}

            {/* Real-time Alert Form Modal */}
            {showRealTimeForm && (
              <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="w-full max-w-2xl">
                  <RealTimeAlertForm 
                    onSubmit={handleSendRealTimeAlert}
                    onCancel={() => setShowRealTimeForm(false)}
                  />
                </div>
              </div>
            )}
          </div>
        </main>
        <QuickActionToolbar />
      </div>
    </>
  );
};

export default AlertManagementCenter;