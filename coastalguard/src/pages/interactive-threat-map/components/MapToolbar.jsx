import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapToolbar = ({ onToolSelect, activeTool, onSearch, onFullscreen }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const tools = [
    { id: 'pan', name: 'Pan', icon: 'Move', tooltip: 'Pan and zoom map' },
    { id: 'measure', name: 'Measure', icon: 'Ruler', tooltip: 'Measure distance and area' },
    { id: 'draw', name: 'Draw', icon: 'Edit', tooltip: 'Draw analysis areas' },
    { id: 'info', name: 'Info', icon: 'Info', tooltip: 'Click for detailed information' }
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      onSearch(searchQuery?.trim());
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  return (
    <div className="absolute top-4 right-4 flex flex-col space-y-2">
      {/* Search Bar */}
      {showSearch && (
        <div className="bg-card border border-border rounded-lg shadow-elevation-2 p-2">
          <form onSubmit={handleSearch} className="flex items-center space-x-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              placeholder="Search location..."
              className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              autoFocus
            />
            <Button type="submit" size="sm" variant="default">
              <Icon name="Search" size={16} />
            </Button>
            <Button 
              type="button" 
              size="sm" 
              variant="ghost"
              onClick={() => setShowSearch(false)}
            >
              <Icon name="X" size={16} />
            </Button>
          </form>
        </div>
      )}
      {/* Main Toolbar */}
      <div className="bg-card border border-border rounded-lg shadow-elevation-2 p-2">
        <div className="flex flex-col space-y-1">
          {/* Search Toggle */}
          <Button
            variant={showSearch ? "default" : "ghost"}
            size="icon"
            onClick={() => setShowSearch(!showSearch)}
            title="Search locations"
          >
            <Icon name="Search" size={20} />
          </Button>

          {/* Divider */}
          <div className="h-px bg-border my-1"></div>

          {/* Map Tools */}
          {tools?.map((tool) => (
            <Button
              key={tool?.id}
              variant={activeTool === tool?.id ? "default" : "ghost"}
              size="icon"
              onClick={() => onToolSelect(tool?.id)}
              title={tool?.tooltip}
            >
              <Icon name={tool?.icon} size={20} />
            </Button>
          ))}

          {/* Divider */}
          <div className="h-px bg-border my-1"></div>

          {/* Fullscreen Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onFullscreen}
            title="Toggle fullscreen"
          >
            <Icon name="Maximize" size={20} />
          </Button>

          {/* Refresh */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => window.location?.reload()}
            title="Refresh map data"
          >
            <Icon name="RefreshCw" size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MapToolbar;