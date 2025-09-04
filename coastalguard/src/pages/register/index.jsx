import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RegistrationProgress from './components/RegistrationProgress';
import BasicInformationStep from './components/BasicInformationStep';
import OrganizationDetailsStep from './components/OrganizationDetailsStep';
import VerificationPreferencesStep from './components/VerificationPreferencesStep';
import RegistrationSuccess from './components/RegistrationSuccess';

const Register = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    // Basic Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    
    // Organization Details
    organizationType: '',
    organizationName: '',
    role: '',
    employeeId: '',
    department: '',
    experience: '',
    
    // Verification & Preferences
    coastalRegion: '',
    city: '',
    state: '',
    alertTypes: [],
    deliveryMethods: [],
    agreeToTerms: false,
    emergencyConsent: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
        if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
        if (!formData?.email?.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
          newErrors.email = 'Please enter a valid email address';
        }
        if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
        if (!formData?.password) {
          newErrors.password = 'Password is required';
        } else if (formData?.password?.length < 8) {
          newErrors.password = 'Password must be at least 8 characters';
        }
        if (formData?.password !== formData?.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
        break;

      case 2:
        if (!formData?.organizationType) newErrors.organizationType = 'Organization type is required';
        if (!formData?.organizationName?.trim()) newErrors.organizationName = 'Organization name is required';
        if (!formData?.role) newErrors.role = 'Role selection is required';
        if (!formData?.employeeId?.trim()) newErrors.employeeId = 'Employee/Member ID is required';
        break;

      case 3:
        if (!formData?.coastalRegion) newErrors.coastalRegion = 'Coastal region is required';
        if (!formData?.city?.trim()) newErrors.city = 'City is required';
        if (!formData?.state?.trim()) newErrors.state = 'State is required';
        if (!formData?.alertTypes?.length) newErrors.alertTypes = 'Please select at least one alert type';
        if (!formData?.deliveryMethods?.length) newErrors.deliveryMethods = 'Please select at least one delivery method';
        if (!formData?.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms of service';
        if (!formData?.emergencyConsent) newErrors.emergencyConsent = 'Emergency communication consent is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful registration
      console.log('Registration data:', formData);
      setIsComplete(true);
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    if (isComplete) {
      return <RegistrationSuccess userEmail={formData?.email} />;
    }

    switch (currentStep) {
      case 1:
        return (
          <BasicInformationStep
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleNext}
            errors={errors}
          />
        );
      case 2:
        return (
          <OrganizationDetailsStep
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleNext}
            onBack={handleBack}
            errors={errors}
          />
        );
      case 3:
        return (
          <VerificationPreferencesStep
            formData={formData}
            onInputChange={handleInputChange}
            onBack={handleBack}
            onSubmit={handleSubmit}
            errors={errors}
            isLoading={isLoading}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Register - CoastalGuard Emergency Monitoring System</title>
        <meta name="description" content="Create your CoastalGuard account to access real-time coastal threat monitoring, emergency alerts, and disaster management tools." />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/real-time-monitoring-dashboard" className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={20} color="white" />
                </div>
                <span className="text-xl font-bold text-foreground">CoastalGuard</span>
              </Link>
              
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">Already have an account?</span>
                <Link to="/login">
                  <Button variant="outline" size="sm" iconName="LogIn" iconPosition="left">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-card rounded-lg shadow-elevation-1 border border-border overflow-hidden">
            <div className="px-8 py-6 border-b border-border">
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Create Your CoastalGuard Account
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Join the coastal monitoring network to receive real-time threat alerts, 
                  access emergency management tools, and help protect coastal communities.
                </p>
              </div>
              
              {!isComplete && (
                <RegistrationProgress currentStep={currentStep} />
              )}
            </div>

            <div className="px-8 py-8">
              {errors?.submit && (
                <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Icon name="AlertCircle" size={16} className="text-destructive" />
                    <span className="text-sm text-destructive font-medium">{errors?.submit}</span>
                  </div>
                </div>
              )}

              {renderStepContent()}
            </div>
          </div>

          {/* Additional Information */}
          {!isComplete && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name="Shield" size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Secure & Verified</h3>
                <p className="text-sm text-muted-foreground">
                  Your data is protected with enterprise-grade security and verified access controls.
                </p>
              </div>

              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name="Zap" size={24} className="text-success" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Real-time Alerts</h3>
                <p className="text-sm text-muted-foreground">
                  Receive instant notifications about coastal threats and emergency situations.
                </p>
              </div>

              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name="Users" size={24} className="text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Community Network</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with emergency responders, researchers, and coastal communities.
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <Icon name="Shield" size={14} color="white" />
                </div>
                <span className="text-sm text-muted-foreground">
                  © {new Date()?.getFullYear()} CoastalGuard. All rights reserved.
                </span>
              </div>
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-foreground transition-colors">Support</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Register;