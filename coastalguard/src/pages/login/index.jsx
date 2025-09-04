import React from 'react';
import { Helmet } from 'react-helmet';
import LoginForm from './components/LoginForm';
import CoastalImagery from './components/CoastalImagery';
import RoleAccessInfo from './components/RoleAccessInfo';
import SecurityFooter from './components/SecurityFooter';

const LoginPage = () => {
  return (
    <>
      <Helmet>
        <title>Login - CoastalGuard Emergency Response System</title>
        <meta name="description" content="Secure login to CoastalGuard coastal threat monitoring and early warning system. Access real-time monitoring, alerts, and emergency response tools." />
        <meta name="keywords" content="coastal monitoring, emergency response, login, threat detection, disaster management" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="flex min-h-screen">
          {/* Left Side - Coastal Imagery (Hidden on mobile) */}
          <div className="hidden lg:flex lg:w-3/5 xl:w-2/3">
            <CoastalImagery />
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full lg:w-2/5 xl:w-1/3 flex flex-col">
            <div className="flex-1 flex items-center justify-center p-6 lg:p-8">
              <div className="w-full max-w-md space-y-6">
                {/* Main Login Form */}
                <LoginForm />

                {/* Role Access Information */}
                <RoleAccessInfo />

                {/* Security Footer */}
                <SecurityFooter />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Coastal Imagery Preview */}
        <div className="lg:hidden">
          <div className="h-32 relative overflow-hidden">
            <CoastalImagery />
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;