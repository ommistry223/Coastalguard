import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RegistrationSuccess = ({ userEmail }) => {
  return (
    <div className="text-center space-y-6 py-8">
      <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
        <Icon name="CheckCircle" size={40} className="text-success" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Account Created Successfully!</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Your CoastalGuard account has been created. We've sent a verification email to{' '}
          <span className="font-medium text-foreground">{userEmail}</span>
        </p>
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 max-w-md mx-auto">
        <div className="flex items-start space-x-3">
          <Icon name="Mail" size={20} className="text-primary mt-0.5" />
          <div className="text-left">
            <h3 className="font-semibold text-foreground mb-2">Next Steps:</h3>
            <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
              <li>Check your email inbox for verification link</li>
              <li>Click the verification link to activate your account</li>
              <li>Log in to access your CoastalGuard dashboard</li>
              <li>Complete your profile setup for full access</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Didn't receive the email? Check your spam folder or{' '}
          <button className="text-primary hover:underline font-medium">
            resend verification email
          </button>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/login">
            <Button variant="default" iconName="LogIn" iconPosition="left">
              Go to Login
            </Button>
          </Link>
          <Link to="/real-time-monitoring-dashboard">
            <Button variant="outline" iconName="Activity" iconPosition="left">
              View Dashboard
            </Button>
          </Link>
        </div>
      </div>

      <div className="pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Need help? Contact our support team at{' '}
          <a href="mailto:support@coastalguard.gov" className="text-primary hover:underline">
            support@coastalguard.gov
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegistrationSuccess;