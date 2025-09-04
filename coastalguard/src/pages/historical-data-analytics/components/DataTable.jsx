import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DataTable = ({ filters }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRows, setSelectedRows] = useState([]);

  // Mock historical data
  const rawData = [
    {
      id: 1,
      date: '2024-08-28',
      time: '14:30',
      threatType: 'Storm Surge',
      location: 'North Coast - Bay Area',
      severity: 'High',
      magnitude: 8.2,
      duration: '4.5 hours',
      impactArea: '15.2 km²',
      casualties: 0,
      economicLoss: 2400000,
      responseTime: '12 minutes',
      status: 'Resolved',
      dataSource: 'IoT Sensors'
    },
    {
      id: 2,
      date: '2024-08-25',
      time: '09:15',
      threatType: 'Coastal Erosion',
      location: 'East Shore - Rocky Point',
      severity: 'Medium',
      magnitude: 5.8,
      duration: '2.1 hours',
      impactArea: '8.7 km²',
      casualties: 0,
      economicLoss: 850000,
      responseTime: '18 minutes',
      status: 'Monitoring',
      dataSource: 'Satellite'
    },
    {
      id: 3,
      date: '2024-08-22',
      time: '22:45',
      threatType: 'Algal Bloom',
      location: 'South Coast - Marina District',
      severity: 'Critical',
      magnitude: 9.1,
      duration: '12.3 hours',
      impactArea: '28.5 km²',
      casualties: 3,
      economicLoss: 5200000,
      responseTime: '8 minutes',
      status: 'Resolved',
      dataSource: 'AI/ML Analysis'
    },
    {
      id: 4,
      date: '2024-08-20',
      time: '16:20',
      threatType: 'Sea Level Rise',
      location: 'West Coast - Harbor Zone',
      severity: 'Low',
      magnitude: 3.4,
      duration: '6.8 hours',
      impactArea: '5.3 km²',
      casualties: 0,
      economicLoss: 320000,
      responseTime: '25 minutes',
      status: 'Resolved',
      dataSource: 'Tide Gauges'
    },
    {
      id: 5,
      date: '2024-08-18',
      time: '11:30',
      threatType: 'Pollution Spike',
      location: 'North Coast - Industrial Area',
      severity: 'High',
      magnitude: 7.6,
      duration: '3.2 hours',
      impactArea: '12.1 km²',
      casualties: 1,
      economicLoss: 1800000,
      responseTime: '15 minutes',
      status: 'Under Investigation',
      dataSource: 'Community Reports'
    },
    {
      id: 6,
      date: '2024-08-15',
      time: '07:45',
      threatType: 'Cyclonic Activity',
      location: 'East Coast - Coastal Highway',
      severity: 'Critical',
      magnitude: 9.8,
      duration: '18.7 hours',
      impactArea: '45.2 km²',
      casualties: 12,
      economicLoss: 8900000,
      responseTime: '5 minutes',
      status: 'Resolved',
      dataSource: 'Weather Stations'
    }
  ];

  const pageSizeOptions = [
    { value: 10, label: '10 per page' },
    { value: 25, label: '25 per page' },
    { value: 50, label: '50 per page' },
    { value: 100, label: '100 per page' }
  ];

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'text-destructive bg-destructive/10';
      case 'high': return 'text-warning bg-warning/10';
      case 'medium': return 'text-primary bg-primary/10';
      case 'low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'resolved': return 'text-success bg-success/10';
      case 'monitoring': return 'text-warning bg-warning/10';
      case 'under investigation': return 'text-primary bg-primary/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(amount);
  };

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    let filtered = rawData?.filter(item => {
      const matchesSearch = searchTerm === '' || 
        Object.values(item)?.some(value => 
          value?.toString()?.toLowerCase()?.includes(searchTerm?.toLowerCase())
        );
      return matchesSearch;
    });

    // Apply sorting
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        // Handle different data types
        if (sortConfig?.key === 'date') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        } else if (typeof aValue === 'string') {
          aValue = aValue?.toLowerCase();
          bValue = bValue?.toLowerCase();
        }

        if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [rawData, searchTerm, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedData?.length / pageSize);
  const paginatedData = filteredAndSortedData?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev?.includes(id) 
        ? prev?.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedRows(
      selectedRows?.length === paginatedData?.length 
        ? [] 
        : paginatedData?.map(row => row?.id)
    );
  };

  const exportData = (format) => {
    console.log(`Exporting ${selectedRows?.length || filteredAndSortedData?.length} records as ${format}`);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Table Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="mb-4 lg:mb-0">
          <h3 className="text-xl font-semibold text-foreground mb-2">Historical Incident Records</h3>
          <p className="text-sm text-muted-foreground">
            Detailed records of coastal threats and emergency responses
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            type="search"
            placeholder="Search records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full sm:w-64"
          />
          <Select
            options={pageSizeOptions}
            value={pageSize}
            onChange={setPageSize}
            className="w-full sm:w-32"
          />
        </div>
      </div>
      {/* Export Actions */}
      {selectedRows?.length > 0 && (
        <div className="flex items-center justify-between p-3 bg-primary/10 border border-primary/20 rounded-lg mb-4">
          <span className="text-sm font-medium text-primary">
            {selectedRows?.length} records selected
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => exportData('csv')}>
              Export CSV
            </Button>
            <Button variant="outline" size="sm" onClick={() => exportData('pdf')}>
              Export PDF
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setSelectedRows([])}>
              Clear Selection
            </Button>
          </div>
        </div>
      )}
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-3">
                <input
                  type="checkbox"
                  checked={selectedRows?.length === paginatedData?.length && paginatedData?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              {[
                { key: 'date', label: 'Date' },
                { key: 'threatType', label: 'Threat Type' },
                { key: 'location', label: 'Location' },
                { key: 'severity', label: 'Severity' },
                { key: 'magnitude', label: 'Magnitude' },
                { key: 'economicLoss', label: 'Economic Loss' },
                { key: 'responseTime', label: 'Response Time' },
                { key: 'status', label: 'Status' }
              ]?.map(column => (
                <th
                  key={column?.key}
                  className="text-left p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => handleSort(column?.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span className="text-sm font-medium text-foreground">{column?.label}</span>
                    <Icon 
                      name={
                        sortConfig?.key === column?.key 
                          ? sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown' :'ChevronsUpDown'
                      } 
                      size={14} 
                      className="text-muted-foreground"
                    />
                  </div>
                </th>
              ))}
              <th className="text-left p-3">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((row) => (
              <tr key={row?.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedRows?.includes(row?.id)}
                    onChange={() => handleSelectRow(row?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-3">
                  <div className="text-sm text-foreground">{row?.date}</div>
                  <div className="text-xs text-muted-foreground">{row?.time}</div>
                </td>
                <td className="p-3">
                  <span className="text-sm font-medium text-foreground">{row?.threatType}</span>
                </td>
                <td className="p-3">
                  <span className="text-sm text-foreground">{row?.location}</span>
                </td>
                <td className="p-3">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(row?.severity)}`}>
                    {row?.severity}
                  </span>
                </td>
                <td className="p-3">
                  <span className="text-sm font-mono text-foreground">{row?.magnitude}</span>
                </td>
                <td className="p-3">
                  <span className="text-sm font-medium text-foreground">{formatCurrency(row?.economicLoss)}</span>
                </td>
                <td className="p-3">
                  <span className="text-sm text-foreground">{row?.responseTime}</span>
                </td>
                <td className="p-3">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row?.status)}`}>
                    {row?.status}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Icon name="Eye" size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Icon name="Download" size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="text-sm text-muted-foreground mb-4 sm:mb-0">
          Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, filteredAndSortedData?.length)} of {filteredAndSortedData?.length} results
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <Icon name="ChevronLeft" size={16} />
            Previous
          </Button>
          
          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = i + 1;
              return (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-8 h-8 p-0"
                >
                  {page}
                </Button>
              );
            })}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;