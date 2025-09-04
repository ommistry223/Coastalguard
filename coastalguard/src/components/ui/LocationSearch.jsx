import React, { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';
import Input from './Input';

const LocationSearch = ({ onLocationSelect, className = '' }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Mock coastal locations for suggestions
  const coastalLocations = [
    { name: 'Miami Beach, FL', lat: 25.7907, lng: -80.1300 },
    { name: 'Key West, FL', lat: 24.5551, lng: -81.7800 },
    { name: 'Outer Banks, NC', lat: 35.5585, lng: -75.4665 },
    { name: 'Charleston, SC', lat: 32.7765, lng: -79.9311 },
    { name: 'Savannah, GA', lat: 32.0809, lng: -81.0912 },
    { name: 'Myrtle Beach, SC', lat: 33.6891, lng: -78.8867 },
    { name: 'Wilmington, NC', lat: 34.2257, lng: -77.9447 },
    { name: 'Virginia Beach, VA', lat: 36.8529, lng: -75.9780 },
    { name: 'Ocean City, MD', lat: 38.3365, lng: -75.0849 },
    { name: 'Atlantic City, NJ', lat: 39.3643, lng: -74.4229 },
    { name: 'Cape May, NJ', lat: 38.9351, lng: -74.9060 },
    { name: 'Boston, MA', lat: 42.3601, lng: -71.0589 },
    { name: 'Portland, ME', lat: 43.6591, lng: -70.2568 },
    { name: 'Newport, RI', lat: 41.4901, lng: -71.3128 },
    { name: 'New York City, NY', lat: 40.7128, lng: -74.0060 },
    { name: 'Cape Cod, MA', lat: 41.6699, lng: -70.3612 },
    { name: 'Nantucket, MA', lat: 41.2835, lng: -70.0994 },
    { name: 'Martha\'s Vineyard, MA', lat: 41.3912, lng: -70.6412 },
    { name: 'Newport News, VA', lat: 37.0871, lng: -76.4922 },
    { name: 'Norfolk, VA', lat: 36.8508, lng: -76.2859 }
  ];

  // Handle clicks outside the component to close suggestions
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef.current && 
        !inputRef.current.contains(event.target) &&
        suggestionsRef.current && 
        !suggestionsRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle search input
  const handleInputChange = (value) => {
    setQuery(value);
    
    if (value.length > 1) {
      setIsLoading(true);
      setError(null);
      
      // Simulate API call delay
      setTimeout(() => {
        try {
          // Filter locations based on query
          const filtered = coastalLocations.filter(location => 
            location.name.toLowerCase().includes(value.toLowerCase())
          );
          setSuggestions(filtered.slice(0, 5)); // Limit to 5 suggestions
          setShowSuggestions(true);
        } catch (err) {
          setError('Failed to load location suggestions');
        } finally {
          setIsLoading(false);
        }
      }, 300);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Handle suggestion selection
  const handleSuggestionSelect = (location) => {
    setQuery(location.name);
    setShowSuggestions(false);
    onLocationSelect(location);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // Find exact match or use first suggestion
      const exactMatch = coastalLocations.find(loc => 
        loc.name.toLowerCase() === query.toLowerCase()
      );
      
      if (exactMatch) {
        onLocationSelect(exactMatch);
      } else if (suggestions.length > 0) {
        onLocationSelect(suggestions[0]);
      } else {
        // If no match, treat as custom location
        onLocationSelect({ name: query, lat: null, lng: null });
      }
      setShowSuggestions(false);
    }
  };

  return (
    <div className={`relative ${className}`} ref={inputRef}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Input
            type="text"
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Search coastal location..."
            className="pl-10 pr-10"
            onFocus={() => query.length > 1 && setShowSuggestions(true)}
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon name="Search" size={16} className="text-muted-foreground" />
          </div>
          {isLoading && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <Icon name="Loader" size={16} className="text-muted-foreground animate-spin" />
            </div>
          )}
          {query && !isLoading && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSuggestions([]);
                setShowSuggestions(false);
              }}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={16} />
            </button>
          )}
        </div>
      </form>

      {/* Suggestions dropdown */}
      {showSuggestions && (suggestions.length > 0 || error) && (
        <div 
          ref={suggestionsRef}
          className="absolute z-50 mt-1 w-full bg-popover border border-border rounded-md shadow-lg max-h-60 overflow-auto"
        >
          {error ? (
            <div className="px-4 py-2 text-sm text-destructive">
              <Icon name="AlertCircle" size={16} className="inline mr-2" />
              {error}
            </div>
          ) : (
            <ul>
              {suggestions.map((location, index) => (
                <li
                  key={`${location.name}-${index}`}
                  className="px-4 py-2 text-sm text-foreground hover:bg-muted cursor-pointer flex items-center"
                  onClick={() => handleSuggestionSelect(location)}
                >
                  <Icon name="MapPin" size={16} className="mr-2 text-muted-foreground" />
                  <span>{location.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationSearch;