import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  gradientClass: string;
  glowClass: string;
}

const RoleCard: React.FC<RoleCardProps> = ({
  title,
  description,
  icon: Icon,
  onClick,
  gradientClass,
  glowClass,
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative w-full p-8 rounded-3xl bg-card overflow-hidden",
        "hover:scale-[1.03] active:scale-[0.98]",
        "transition-all duration-500 ease-out",
        "flex flex-col items-center text-center gap-6",
        "border-2 border-border/50 hover:border-transparent",
        "focus:outline-none focus:ring-4 focus:ring-primary/30",
        "shadow-elderly-md hover:shadow-elderly-lg",
        glowClass
      )}
    >
      {/* Decorative Background Blobs */}
      <div className={cn(
        "absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-2xl transition-all duration-500",
        "group-hover:opacity-40 group-hover:scale-125",
        gradientClass
      )} />
      <div className={cn(
        "absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-15 blur-xl transition-all duration-500",
        "group-hover:opacity-30",
        gradientClass
      )} />

      {/* Icon Container */}
      <div
        className={cn(
          "relative w-32 h-32 rounded-3xl flex items-center justify-center",
          "transition-all duration-500 group-hover:scale-110 group-hover:rotate-3",
          gradientClass,
          "shadow-lg"
        )}
      >
        {/* Pulse ring animation */}
        <div className={cn(
          "absolute inset-0 rounded-3xl animate-pulse-ring opacity-0 group-hover:opacity-100",
          gradientClass
        )} />
        <Icon className="w-16 h-16 text-white drop-shadow-lg" strokeWidth={2} />
      </div>

      {/* Text Content */}
      <div className="space-y-3 relative z-10">
        <h2 className="text-elderly-xl font-extrabold text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h2>
        <p className="text-elderly-base text-muted-foreground leading-relaxed max-w-xs">
          {description}
        </p>
      </div>

      {/* Bottom Accent Line */}
      <div className={cn(
        "absolute bottom-0 left-0 right-0 h-1.5 transition-all duration-500",
        "translate-y-full group-hover:translate-y-0",
        gradientClass
      )} />

      {/* Arrow Indicator */}
      <div className={cn(
        "absolute bottom-6 right-6 w-14 h-14 rounded-2xl flex items-center justify-center",
        "transition-all duration-500",
        "opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0",
        gradientClass
      )}>
        <svg
          className="w-7 h-7 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  );
};

export default RoleCard;