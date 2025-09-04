import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Textarea from '../../../components/ui/Textarea';

const RealTimeAlertForm = ({ onSubmit, onCancel }) => {
  const [alertData, setAlertData] = useState({
    title: '',
    description: '',
    severity: 'moderate',
    location: '',
    category: 'general'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (field, value) => {
    setAlertData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!alertData.title || !alertData.description || !alertData.location) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await onSubmit(alertData);
    } catch (err) {
      setError('Failed to send alert: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Send Real-time Alert</h2>
        <Button variant="ghost" size="sm" onClick={onCancel}>
          <Icon name="X" size={16} />
        </Button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded text-destructive text-sm">
          <div className="flex items-center">
            <Icon name="AlertCircle" size={16} className="mr-2" />
            {error}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Alert Title <span className="text-destructive">*</span>
            </label>
            <Input
              value={alertData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter alert title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Description <span className="text-destructive">*</span>
            </label>
            <Textarea
              value={alertData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Enter detailed description of the alert"
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Severity <span className="text-destructive">*</span>
              </label>
              <Select
                value={alertData.severity}
                onChange={(e) => handleChange('severity', e.target.value)}
              >
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Category <span className="text-destructive">*</span>
              </label>
              <Select
                value={alertData.category}
                onChange={(e) => handleChange('category', e.target.value)}
              >
                <option value="general">General</option>
                <option value="weather">Weather</option>
                <option value="marine">Marine</option>
                <option value="pollution">Pollution</option>
                <option value="security">Security</option>
                <option value="emergency">Emergency</option>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Location <span className="text-destructive">*</span>
            </label>
            <Input
              value={alertData.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="Enter location (e.g., Miami Beach, FL)"
              required
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={onCancel} type="button">
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Icon name="Loader" size={16} className="animate-spin mr-2" />
                  Sending...
                </>
              ) : (
                <>
                  <Icon name="Send" size={16} className="mr-2" />
                  Send Alert
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default RealTimeAlertForm;