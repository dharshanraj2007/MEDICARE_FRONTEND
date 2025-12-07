import React from 'react';
import { Bell, Clock, Calendar, AlertTriangle, Sparkles, Volume2 } from 'lucide-react';
import { Medicine } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { handleTextToSpeech } from '@/lib/placeholderFunctions';

interface ReminderSectionProps {
  medicines: Medicine[];
  className?: string;
  enableVoice?: boolean;
}

const ReminderSection: React.FC<ReminderSectionProps> = ({ medicines, className, enableVoice = false }) => {
  const pendingMedicines = medicines.filter(m => m.status === 'pending');
  const nextReminder = pendingMedicines.find(m => m.nextReminder);
  const missedCount = medicines.filter(m => m.status === 'missed').length;

  const speakSchedule = () => {
    const scheduleText = medicines.map((med, index) => {
      const statusText = med.status === 'completed' ? 'already taken' : 
                        med.status === 'missed' ? 'missed' : 'pending';
      return `${index + 1}. ${med.name}, ${med.dosage}, ${med.timing}, status: ${statusText}`;
    }).join('. ');
    
    const message = `Your today's medication schedule: ${scheduleText}`;
    handleTextToSpeech(message);
  };

  const speakMedicine = (medicine: Medicine) => {
    const statusText = medicine.status === 'completed' ? 'You have already taken this.' : 
                      medicine.status === 'missed' ? 'This was missed. Please take it now.' : 
                      'This is pending.';
    const message = `${medicine.name}, ${medicine.dosage}. Take it ${medicine.timing}. ${statusText}`;
    handleTextToSpeech(message);
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Next Reminder Card */}
      {nextReminder && (
        <div className="relative bg-card rounded-3xl p-6 shadow-elderly-md border-2 border-primary/30 animate-scale-in overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute -top-10 -right-10 w-40 h-40 gradient-primary opacity-15 blur-3xl rounded-full" />
          
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
              <Bell className="w-7 h-7 text-white animate-wiggle" />
            </div>
            <div>
              <h3 className="text-elderly-lg font-extrabold text-foreground">Next Reminder</h3>
              <p className="text-elderly-sm text-muted-foreground">Upcoming medication</p>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-5 relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <span className="text-elderly-xl font-extrabold text-primary">
                {nextReminder.nextReminder}
              </span>
            </div>
            <div className="pl-13">
              <p className="text-elderly-lg font-bold text-foreground">{nextReminder.name}</p>
              <p className="text-elderly-base text-muted-foreground">{nextReminder.dosage} • {nextReminder.timing}</p>
            </div>
          </div>
        </div>
      )}

      {/* Missed Alert */}
      {missedCount > 0 && (
        <div className="relative bg-destructive/10 rounded-3xl p-6 border-2 border-destructive/40 animate-scale-in overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 gradient-coral opacity-20 blur-3xl rounded-full" />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl gradient-coral flex items-center justify-center shadow-lg animate-pulse">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-elderly-lg font-extrabold text-destructive">
                {missedCount} Missed {missedCount === 1 ? 'Medicine' : 'Medicines'}
              </h3>
              <p className="text-elderly-base text-foreground">
                Please take your medication as soon as possible
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Today's Schedule */}
      <div className="relative bg-card rounded-3xl p-6 shadow-elderly-md overflow-hidden">
        <div className="absolute -bottom-10 -left-10 w-40 h-40 gradient-violet opacity-10 blur-3xl rounded-full" />
        
        <div className="flex items-center justify-between gap-4 mb-5 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl gradient-violet flex items-center justify-center shadow-lg">
              <Calendar className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-elderly-lg font-extrabold text-foreground">Today's Schedule</h3>
              <p className="text-elderly-sm text-muted-foreground">
                {medicines.length} medications total
              </p>
            </div>
          </div>
          
          {enableVoice && (
            <Button
              variant="elderly"
              size="lg"
              onClick={speakSchedule}
              className="gap-2 animate-pulse-gentle"
            >
              <Volume2 className="w-6 h-6" />
              Read Schedule
            </Button>
          )}
        </div>

        <div className="space-y-3 relative z-10">
          {medicines.map((medicine, index) => (
            <div
              key={medicine.id}
              onClick={enableVoice ? () => speakMedicine(medicine) : undefined}
              className={cn(
                "flex items-center justify-between p-4 rounded-2xl transition-all duration-300 border",
                medicine.status === 'completed' && "bg-success/10 border-success/30",
                medicine.status === 'pending' && "bg-warning/10 border-warning/30",
                medicine.status === 'missed' && "bg-destructive/10 border-destructive/30",
                enableVoice && "cursor-pointer hover:scale-[1.02] hover:shadow-md active:scale-[0.98]"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-4 h-4 rounded-full shadow-sm",
                    medicine.status === 'completed' && "bg-success",
                    medicine.status === 'pending' && "bg-warning animate-pulse",
                    medicine.status === 'missed' && "bg-destructive"
                  )}
                />
                <div>
                  <p className="text-elderly-base font-bold text-foreground">{medicine.name}</p>
                  <p className="text-elderly-sm text-muted-foreground">{medicine.timing}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {enableVoice && (
                  <Volume2 className="w-5 h-5 text-muted-foreground" />
                )}
                <span
                  className={cn(
                    "text-elderly-sm font-bold capitalize px-4 py-1.5 rounded-full border",
                    medicine.status === 'completed' && "bg-success/20 text-success border-success/30",
                    medicine.status === 'pending' && "bg-warning/20 text-warning border-warning/30",
                    medicine.status === 'missed' && "bg-destructive/20 text-destructive border-destructive/30"
                  )}
                >
                  {medicine.status === 'completed' && <Sparkles className="w-3 h-3 inline mr-1" />}
                  {medicine.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReminderSection;