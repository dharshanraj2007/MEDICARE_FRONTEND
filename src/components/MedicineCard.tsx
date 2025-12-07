import React from 'react';
import { Check, Clock, AlertCircle, Pill, Info, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Medicine } from '@/types';
import { cn } from '@/lib/utils';

interface MedicineCardProps {
  medicine: Medicine;
  onMarkTaken: (id: string) => void;
  showDetails?: boolean;
}

const MedicineCard: React.FC<MedicineCardProps> = ({
  medicine,
  onMarkTaken,
  showDetails = true,
}) => {
  const statusConfig = {
    completed: {
      icon: Check,
      label: 'Taken',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/40',
      textColor: 'text-success',
      gradientClass: 'gradient-mint',
      glowClass: 'shadow-glow-success',
    },
    pending: {
      icon: Clock,
      label: 'Pending',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/40',
      textColor: 'text-warning',
      gradientClass: 'gradient-sunset',
      glowClass: '',
    },
    missed: {
      icon: AlertCircle,
      label: 'Missed',
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive/40',
      textColor: 'text-destructive',
      gradientClass: 'gradient-coral',
      glowClass: '',
    },
  };

  const status = statusConfig[medicine.status];
  const StatusIcon = status.icon;

  return (
    <div
      className={cn(
        "relative bg-card rounded-3xl p-6 transition-all duration-300 hover:scale-[1.02] overflow-hidden",
        "border-2 shadow-elderly-md hover:shadow-elderly-lg",
        status.borderColor,
        "animate-scale-in"
      )}
    >
      {/* Decorative gradient blob */}
      <div className={cn(
        "absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 blur-2xl",
        status.gradientClass
      )} />

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4 relative z-10">
        <div className="flex items-center gap-4">
          {/* Medicine Icon */}
          <div className={cn(
            "w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg",
            status.gradientClass
          )}>
            <Pill className="w-8 h-8 text-white" />
          </div>
          
          {/* Medicine Info */}
          <div>
            <h3 className="text-elderly-lg font-extrabold text-foreground">
              {medicine.name}
            </h3>
            <p className="text-elderly-base text-muted-foreground font-semibold">
              {medicine.dosage}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full border",
            status.bgColor,
            status.borderColor
          )}
        >
          <div className={cn("w-7 h-7 rounded-full flex items-center justify-center", status.gradientClass)}>
            <StatusIcon className="w-4 h-4 text-white" />
          </div>
          <span className={cn("text-elderly-sm font-bold", status.textColor)}>
            {status.label}
          </span>
        </div>
      </div>

      {/* Timing */}
      <div className="flex items-center gap-3 mb-4 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
          <Clock className="w-5 h-5 text-white" />
        </div>
        <span className="text-elderly-base font-bold text-foreground">
          {medicine.timing}
        </span>
      </div>

      {/* Details */}
      {showDetails && medicine.instructions && (
        <div className="mb-4 p-4 bg-info/5 rounded-2xl border border-info/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-info/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-info" />
            </div>
            <p className="text-elderly-sm text-foreground">
              {medicine.instructions}
            </p>
          </div>
        </div>
      )}

      {/* Warnings */}
      {showDetails && medicine.warnings && medicine.warnings.length > 0 && (
        <div className="mb-4 p-4 bg-warning/5 rounded-2xl border border-warning/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-warning/20 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4 text-warning" />
            </div>
            <div>
              <p className="text-elderly-sm font-bold text-warning mb-1">Important:</p>
              <ul className="space-y-1">
                {medicine.warnings.map((warning, index) => (
                  <li key={index} className="text-elderly-sm text-foreground">
                    • {warning}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Next Reminder */}
      {medicine.nextReminder && medicine.status !== 'completed' && (
        <div className="mb-4 flex items-center gap-2 text-elderly-sm text-muted-foreground">
          <Clock className="w-5 h-5" />
          <span>Next reminder: <strong className="text-foreground">{medicine.nextReminder}</strong></span>
        </div>
      )}

      {/* Action Button */}
      {medicine.status === 'pending' && (
        <Button
          className="w-full gradient-mint text-white border-0 hover:opacity-90 shadow-lg rounded-2xl text-elderly-base font-bold h-14"
          onClick={() => onMarkTaken(medicine.id)}
        >
          <Check className="w-6 h-6 mr-2" />
          Mark as Taken
        </Button>
      )}

      {medicine.status === 'missed' && (
        <Button
          variant="outline"
          className="w-full border-2 border-coral text-coral hover:bg-coral hover:text-white rounded-2xl text-elderly-base font-bold h-14"
          onClick={() => onMarkTaken(medicine.id)}
        >
          <Check className="w-6 h-6 mr-2" />
          Take Now (Late)
        </Button>
      )}

      {medicine.status === 'completed' && (
        <div className="flex items-center justify-center gap-3 p-4 gradient-mint rounded-2xl shadow-lg">
          <Sparkles className="w-6 h-6 text-white animate-bounce-subtle" />
          <span className="text-elderly-base font-bold text-white">
            Medicine Taken Successfully
          </span>
        </div>
      )}
    </div>
  );
};

export default MedicineCard;