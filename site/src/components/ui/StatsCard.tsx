import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  change?: number;
  icon: React.ElementType;
  iconBackground: string;
  iconColor: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  iconBackground,
  iconColor,
}) => {
  let changeDisplay = null;
  
  if (change !== undefined) {
    const isPositive = change > 0;
    const isNeutral = change === 0;
    
    const textColor = isPositive 
      ? 'text-success-600' 
      : isNeutral 
        ? 'text-surface-500' 
        : 'text-error-600';
    
    const ChangeIcon = isPositive 
      ? ArrowUp 
      : isNeutral 
        ? Minus 
        : ArrowDown;
    
    changeDisplay = (
      <div className={`flex items-center ${textColor}`}>
        <ChangeIcon className="h-3 w-3 mr-1" />
        <span className="text-xs font-medium">{Math.abs(change)}%</span>
      </div>
    );
  }

  return (
    <div className="card p-6 transition-all duration-300 hover:shadow-soft-md">
      <div className="flex justify-between">
        <div>
          <p className="text-sm font-medium text-surface-500">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-surface-900">{value}</p>
          {changeDisplay && (
            <div className="mt-2 flex items-baseline space-x-1">
              {changeDisplay}
              <span className="text-xs text-surface-500">from last month</span>
            </div>
          )}
        </div>
        <div className={`rounded-full p-3 ${iconBackground}`}>
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;