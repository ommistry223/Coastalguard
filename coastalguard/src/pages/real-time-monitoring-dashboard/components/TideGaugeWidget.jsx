import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const TideGaugeWidget = ({ tideData }) => {
  const getCurrentTideStatus = () => {
    const current = tideData?.current;
    if (current?.trend === 'rising') {
      return {
        icon: 'TrendingUp',
        color: 'text-primary',
        status: 'Rising Tide'
      };
    } else if (current?.trend === 'falling') {
      return {
        icon: 'TrendingDown',
        color: 'text-secondary',
        status: 'Falling Tide'
      };
    } else {
      return {
        icon: 'Minus',
        color: 'text-muted-foreground',
        status: 'Stable'
      };
    }
  };

  const tideStatus = getCurrentTideStatus();

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Tide Gauge Data</h3>
        <div className="flex items-center space-x-2">
          <Icon name={tideStatus?.icon} size={16} className={tideStatus?.color} />
          <span className={`text-sm font-medium ${tideStatus?.color}`}>{tideStatus?.status}</span>
        </div>
      </div>
      {/* Current Tide Level */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Current Level</span>
          <span className="text-2xl font-bold text-foreground">{tideData?.current?.level} ft</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(tideData?.current?.level / tideData?.maxLevel) * 100}%` }}
          ></div>
        </div>
      </div>
      {/* Tide Chart */}
      <div className="h-32 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={tideData?.hourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-popover)',
                border: '1px solid var(--color-border)',
                borderRadius: '6px',
                fontSize: '12px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="level" 
              stroke="var(--color-primary)" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Next High/Low Tides */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-2 bg-muted/50 rounded-lg">
          <Icon name="ArrowUp" size={16} className="text-primary mx-auto mb-1" />
          <div className="text-xs text-muted-foreground">Next High</div>
          <div className="text-sm font-semibold text-foreground">{tideData?.nextHigh?.time}</div>
          <div className="text-xs text-muted-foreground">{tideData?.nextHigh?.level} ft</div>
        </div>
        <div className="text-center p-2 bg-muted/50 rounded-lg">
          <Icon name="ArrowDown" size={16} className="text-secondary mx-auto mb-1" />
          <div className="text-xs text-muted-foreground">Next Low</div>
          <div className="text-sm font-semibold text-foreground">{tideData?.nextLow?.time}</div>
          <div className="text-xs text-muted-foreground">{tideData?.nextLow?.level} ft</div>
        </div>
      </div>
    </div>
  );
};

export default TideGaugeWidget;