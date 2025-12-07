import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  gradientClass: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  gradientClass,
  trend,
}) => {
  return (
    <div className={cn(
      "relative bg-card rounded-3xl p-6 shadow-elderly-md transition-all duration-300 hover:shadow-elderly-lg hover:scale-[1.02] overflow-hidden",
      "border border-border/50 animate-scale-in"
    )}>
      {/* Decorative blob */}
      <div className={cn(
        "absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 blur-2xl",
        gradientClass
      )} />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <p className="text-elderly-base text-muted-foreground font-semibold mb-2">{title}</p>
          <p className="text-elderly-2xl font-extrabold text-foreground">{value}</p>
          {subtitle && (
            <p className="text-elderly-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className={cn(
              "flex items-center gap-2 mt-3 text-elderly-sm font-bold px-3 py-1.5 rounded-full w-fit",
              trend.isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
            )}>
              {trend.isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{trend.value}%</span>
              <span className="text-muted-foreground font-normal">vs last week</span>
            </div>
          )}
        </div>
        <div className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg",
          gradientClass
        )}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;