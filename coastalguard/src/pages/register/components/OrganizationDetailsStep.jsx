import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const OrganizationDetailsStep = ({ formData, onInputChange, onNext, onBack, errors }) => {
  const organizationTypes = [
    { value: 'disaster_management', label: 'Disaster Management Department' },
    { value: 'coastal_government', label: 'Coastal City Government' },
    { value: 'environmental_ngo', label: 'Environmental NGO' },
    { value: 'fisherfolk', label: 'Fisherfolk Community' },
    { value: 'civil_defense', label: 'Civil Defense Team' },
    { value: 'marine_biologist', label: 'Marine Biology Research' },
    { value: 'port_authority', label: 'Port Authority' }
  ];

  const rolesByOrganization = {
    disaster_management: [
      { value: 'emergency_coordinator', label: 'Emergency Coordinator' },
      { value: 'response_manager', label: 'Response Manager' },
      { value: 'operations_chief', label: 'Operations Chief' }
    ],
    coastal_government: [
      { value: 'city_administrator', label: 'City Administrator' },
      { value: 'coastal_planner', label: 'Coastal Planner' },
      { value: 'environmental_officer', label: 'Environmental Officer' }
    ],
    environmental_ngo: [
      { value: 'research_scientist', label: 'Research Scientist' },
      { value: 'conservation_officer', label: 'Conservation Officer' },
      { value: 'field_coordinator', label: 'Field Coordinator' }
    ],
    fisherfolk: [
      { value: 'community_leader', label: 'Community Leader' },
      { value: 'fishing_captain', label: 'Fishing Captain' },
      { value: 'local_observer', label: 'Local Observer' }
    ],
    civil_defense: [
      { value: 'emergency_responder', label: 'Emergency Responder' },
      { value: 'rescue_coordinator', label: 'Rescue Coordinator' },
      { value: 'communications_officer', label: 'Communications Officer' }
    ],
    marine_biologist: [
      { value: 'senior_researcher', label: 'Senior Researcher' },
      { value: 'field_biologist', label: 'Field Biologist' },
      { value: 'data_analyst', label: 'Data Analyst' }
    ],
    port_authority: [
      { value: 'harbor_master', label: 'Harbor Master' },
      { value: 'safety_officer', label: 'Safety Officer' },
      { value: 'operations_manager', label: 'Operations Manager' }
    ]
  };

  const availableRoles = formData?.organizationType ? rolesByOrganization?.[formData?.organizationType] || [] : [];

  const handleSubmit = (e) => {
    e?.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Select
        label="Organization Type"
        options={organizationTypes}
        value={formData?.organizationType}
        onChange={(value) => onInputChange({ target: { name: 'organizationType', value } })}
        error={errors?.organizationType}
        placeholder="Select your organization type"
        required
      />
      <Input
        label="Organization Name"
        type="text"
        name="organizationName"
        placeholder="Enter your organization name"
        value={formData?.organizationName}
        onChange={onInputChange}
        error={errors?.organizationName}
        required
      />
      <Select
        label="Your Role"
        options={availableRoles}
        value={formData?.role}
        onChange={(value) => onInputChange({ target: { name: 'role', value } })}
        error={errors?.role}
        placeholder="Select your role"
        disabled={!formData?.organizationType}
        required
      />
      <Input
        label="Employee/Member ID"
        type="text"
        name="employeeId"
        placeholder="Enter your ID number"
        description="Official identification number within your organization"
        value={formData?.employeeId}
        onChange={onInputChange}
        error={errors?.employeeId}
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Department/Division"
          type="text"
          name="department"
          placeholder="e.g., Emergency Response Unit"
          value={formData?.department}
          onChange={onInputChange}
          error={errors?.department}
        />
        <Input
          label="Years of Experience"
          type="number"
          name="experience"
          placeholder="0"
          min="0"
          max="50"
          value={formData?.experience}
          onChange={onInputChange}
          error={errors?.experience}
        />
      </div>
      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={onBack} iconName="ArrowLeft">
          Back to Basic Information
        </Button>
        <Button type="submit" iconName="ArrowRight" iconPosition="right">
          Continue to Verification
        </Button>
      </div>
    </form>
  );
};

export default OrganizationDetailsStep;