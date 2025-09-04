import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TimelineControls = ({ isVisible, onToggle, onTimeChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeRange, setTimeRange] = useState('24h');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const timeRanges = [
    { value: '1h', label: '1 Hour' },
    { value: '6h', label: '6 Hours' },
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' }
  ];

  const playbackSpeeds = [
    { value: 0.5, label: '0.5x' },
    { value: 1, label: '1x' },
    { value: 2, label: '2x' },
    { value: 5, label: '5x' },
    { value: 10, label: '10x' }
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = new Date(prev.getTime() + (60000 * playbackSpeed)); // 1 minute per step
          onTimeChange(newTime);
          return newTime;
        });
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, onTimeChange]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    const resetTime = new Date();
    setCurrentTime(resetTime);
    onTimeChange(resetTime);
  };

  const formatTime = (date) => {
    return date?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="absolute bottom-4 right-4 bg-card border border-border rounded-lg p-2 shadow-elevation-2 hover:shadow-elevation-1 transition-all duration-200"
        title="Show Timeline Controls"
      >
        <Icon name="Clock" size={20} />
      </button>
    );
  }

  return (
    <div className="absolute bottom-4 right-4 bg-card border border-border rounded-lg shadow-elevation-2 p-4 w-96">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground">Timeline Playback</h3>
        <button
          onClick={onToggle}
          className="text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <Icon name="X" size={16} />
        </button>
      </div>
      {/* Current Time Display */}
      <div className="text-center mb-4">
        <div className="text-lg font-mono font-semibold text-foreground">
          {formatTime(currentTime)}
        </div>
        <div className="text-xs text-muted-foreground">
          {isPlaying ? 'Playing' : 'Paused'} • {playbackSpeed}x speed
        </div>
      </div>
      {/* Playback Controls */}
      <div className="flex items-center justify-center space-x-2 mb-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            const newTime = new Date(currentTime.getTime() - (3600000 * playbackSpeed)); // 1 hour back
            setCurrentTime(newTime);
            onTimeChange(newTime);
          }}
          title="Step backward"
        >
          <Icon name="SkipBack" size={16} />
        </Button>

        <Button
          variant={isPlaying ? "destructive" : "default"}
          size="icon"
          onClick={handlePlayPause}
          title={isPlaying ? "Pause" : "Play"}
        >
          <Icon name={isPlaying ? "Pause" : "Play"} size={16} />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            const newTime = new Date(currentTime.getTime() + (3600000 * playbackSpeed)); // 1 hour forward
            setCurrentTime(newTime);
            onTimeChange(newTime);
          }}
          title="Step forward"
        >
          <Icon name="SkipForward" size={16} />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={handleReset}
          title="Reset to current time"
        >
          <Icon name="RotateCcw" size={16} />
        </Button>
      </div>
      {/* Time Range Selection */}
      <div className="mb-3">
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Time Range</label>
        <div className="flex space-x-1">
          {timeRanges?.map((range) => (
            <Button
              key={range?.value}
              variant={timeRange === range?.value ? "default" : "outline"}
              size="xs"
              onClick={() => setTimeRange(range?.value)}
              className="flex-1"
            >
              {range?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Playback Speed */}
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Playback Speed</label>
        <div className="flex space-x-1">
          {playbackSpeeds?.map((speed) => (
            <Button
              key={speed?.value}
              variant={playbackSpeed === speed?.value ? "default" : "outline"}
              size="xs"
              onClick={() => setPlaybackSpeed(speed?.value)}
              className="flex-1"
            >
              {speed?.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimelineControls;