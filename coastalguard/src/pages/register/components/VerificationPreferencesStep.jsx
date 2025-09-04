import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';


const VerificationPreferencesStep = ({ formData, onInputChange, onBack, onSubmit, errors, isLoading }) => {
  const [showLocationMap, setShowLocationMap] = useState(false);

  const coastalRegions = [
    { value: 'northeast', label: 'Northeast Coast (Maine to New York)' },
    { value: 'southeast', label: 'Southeast Coast (North Carolina to Florida)' },
    { value: 'gulf', label: 'Gulf Coast (Florida to Texas)' },
    { value: 'west', label: 'West Coast (California to Washington)' },
    { value: 'great_lakes', label: 'Great Lakes Region' },
    { value: 'alaska', label: 'Alaska Coast' },
    { value: 'hawaii', label: 'Hawaii and Pacific Islands' }
  ];

  const alertTypes = [
    { id: 'storm_surge', label: 'Storm Surge Warnings', description: 'High water level alerts' },
    { id: 'coastal_erosion', label: 'Coastal Erosion Updates', description: 'Shoreline change notifications' },
    { id: 'pollution', label: 'Pollution Alerts', description: 'Water quality and contamination warnings' },
    { id: 'illegal_activity', label: 'Illegal Activity Detection', description: 'Unauthorized coastal activities' },
    { id: 'sea_level', label: 'Sea Level Rise Data', description: 'Long-term sea level monitoring' },
    { id: 'algal_bloom', label: 'Algal Bloom Alerts', description: 'Harmful algae outbreak notifications' },
    { id: 'cyclonic', label: 'Cyclonic Activity', description: 'Hurricane and storm tracking' },
    { id: 'weather', label: 'Weather Warnings', description: 'General weather-related alerts' }
  ];

  const deliveryMethods = [
    { id: 'email', label: 'Email Notifications', description: 'Detailed alerts via email' },
    { id: 'sms', label: 'SMS Text Messages', description: 'Urgent alerts via text' },
    { id: 'push', label: 'Push Notifications', description: 'Real-time app notifications' },
    { id: 'dashboard', label: 'Dashboard Alerts', description: 'In-app notification center' }
  ];

  const handleAlertTypeChange = (alertId, checked) => {
    const currentTypes = formData?.alertTypes || [];
    const updatedTypes = checked
      ? [...currentTypes, alertId]
      : currentTypes?.filter(id => id !== alertId);
    
    onInputChange({ target: { name: 'alertTypes', value: updatedTypes } });
  };

  const handleDeliveryMethodChange = (methodId, checked) => {
    const currentMethods = formData?.deliveryMethods || [];
    const updatedMethods = checked
      ? [...currentMethods, methodId]
      : currentMethods?.filter(id => id !== methodId);
    
    onInputChange({ target: { name: 'deliveryMethods', value: updatedMethods } });
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Location Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Geographic Location</h3>
        
        <Select
          label="Primary Coastal Region"
          options={coastalRegions}
          value={formData?.coastalRegion}
          onChange={(value) => onInputChange({ target: { name: 'coastalRegion', value } })}
          error={errors?.coastalRegion}
          placeholder="Select your primary coastal region"
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="City/Municipality"
            type="text"
            name="city"
            placeholder="Enter your city"
            value={formData?.city}
            onChange={onInputChange}
            error={errors?.city}
            required
          />
          <Input
            label="State/Province"
            type="text"
            name="state"
            placeholder="Enter your state"
            value={formData?.state}
            onChange={onInputChange}
            error={errors?.state}
            required
          />
        </div>

        {/* Location Map Toggle */}
        <div className="flex items-center space-x-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowLocationMap(!showLocationMap)}
            iconName={showLocationMap ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
          >
            {showLocationMap ? 'Hide' : 'Show'} Location on Map
          </Button>
        </div>

        {showLocationMap && (
          <div className="h-64 bg-muted rounded-lg border border-border overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="Coastal Location Selection"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=40.7128,-74.0060&z=8&output=embed"
              className="border-0"
            />
          </div>
        )}
      </div>
      {/* Alert Preferences */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Alert Preferences</h3>
        
        <CheckboxGroup 
          label="Alert Types" 
          error={errors?.alertTypes}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {alertTypes?.map((alert) => (
            <Checkbox
              key={alert?.id}
              label={alert?.label}
              description={alert?.description}
              checked={(formData?.alertTypes || [])?.includes(alert?.id)}
              onChange={(e) => handleAlertTypeChange(alert?.id, e?.target?.checked)}
            />
          ))}
        </CheckboxGroup>
      </div>
      {/* Delivery Methods */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Delivery Methods</h3>
        
        <CheckboxGroup 
          label="How would you like to receive alerts?" 
          error={errors?.deliveryMethods}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {deliveryMethods?.map((method) => (
            <Checkbox
              key={method?.id}
              label={method?.label}
              description={method?.description}
              checked={(formData?.deliveryMethods || [])?.includes(method?.id)}
              onChange={(e) => handleDeliveryMethodChange(method?.id, e?.target?.checked)}
            />
          ))}
        </CheckboxGroup>
      </div>
      {/* Terms and Conditions */}
      <div className="space-y-4 p-4 bg-muted/50 rounded-lg border border-border">
        <Checkbox
          label="I agree to the Terms of Service and Privacy Policy"
          description="Required to create your CoastalGuard account"
          checked={formData?.agreeToTerms}
          onChange={(e) => onInputChange({ target: { name: 'agreeToTerms', value: e?.target?.checked } })}
          error={errors?.agreeToTerms}
          required
        />
        
        <Checkbox
          label="I consent to emergency contact and alert communications"
          description="Allows CoastalGuard to send critical emergency notifications"
          checked={formData?.emergencyConsent}
          onChange={(e) => onInputChange({ target: { name: 'emergencyConsent', value: e?.target?.checked } })}
          error={errors?.emergencyConsent}
          required
        />
      </div>
      {/* Action Buttons */}
      <div className="flex justify-between pt-6">
        <Button type="button" variant="outline" onClick={onBack} iconName="ArrowLeft">
          Back to Organization Details
        </Button>
        <Button 
          type="submit" 
          loading={isLoading}
          iconName="UserPlus" 
          iconPosition="right"
          disabled={!formData?.agreeToTerms || !formData?.emergencyConsent}
        >
          Create Account
        </Button>
      </div>
    </form>
  );
};

export default VerificationPreferencesStep;