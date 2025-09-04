import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const BasicInformationStep = ({ formData, onInputChange, onNext, errors }) => {
  const handleSubmit = (e) => {
    e?.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="First Name"
          type="text"
          name="firstName"
          placeholder="Enter your first name"
          value={formData?.firstName}
          onChange={onInputChange}
          error={errors?.firstName}
          required
        />
        <Input
          label="Last Name"
          type="text"
          name="lastName"
          placeholder="Enter your last name"
          value={formData?.lastName}
          onChange={onInputChange}
          error={errors?.lastName}
          required
        />
      </div>
      <Input
        label="Email Address"
        type="email"
        name="email"
        placeholder="Enter your email address"
        description="This will be used for account verification and alerts"
        value={formData?.email}
        onChange={onInputChange}
        error={errors?.email}
        required
      />
      <Input
        label="Phone Number"
        type="tel"
        name="phone"
        placeholder="+1 (555) 123-4567"
        description="Required for emergency SMS alerts"
        value={formData?.phone}
        onChange={onInputChange}
        error={errors?.phone}
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Create a strong password"
          description="Minimum 8 characters with letters and numbers"
          value={formData?.password}
          onChange={onInputChange}
          error={errors?.password}
          required
        />
        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData?.confirmPassword}
          onChange={onInputChange}
          error={errors?.confirmPassword}
          required
        />
      </div>
      <div className="flex justify-end pt-4">
        <Button type="submit" iconName="ArrowRight" iconPosition="right">
          Continue to Organization Details
        </Button>
      </div>
    </form>
  );
};

export default BasicInformationStep;