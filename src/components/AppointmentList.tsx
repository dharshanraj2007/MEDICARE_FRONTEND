import React from 'react';
import { Calendar, Clock, MapPin, User, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Appointment } from '@/types';
import { mockAppointments } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface AppointmentListProps {
  className?: string;
}

const AppointmentList: React.FC<AppointmentListProps> = ({ className }) => {
  const appointments = mockAppointments;

  const statusConfig = {
    upcoming: {
      icon: Clock,
      label: 'Upcoming',
      bgColor: 'bg-info/10',
      textColor: 'text-info',
      borderColor: 'border-info/30',
    },
    completed: {
      icon: CheckCircle,
      label: 'Completed',
      bgColor: 'bg-success/10',
      textColor: 'text-success',
      borderColor: 'border-success/30',
    },
    cancelled: {
      icon: XCircle,
      label: 'Cancelled',
      bgColor: 'bg-destructive/10',
      textColor: 'text-destructive',
      borderColor: 'border-destructive/30',
    },
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={cn("space-y-5", className)}>
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center">
          <Calendar className="w-7 h-7 text-accent-foreground" />
        </div>
        <div>
          <h2 className="text-elderly-xl font-bold text-foreground">Upcoming Appointments</h2>
          <p className="text-elderly-sm text-muted-foreground">
            {appointments.filter(a => a.status === 'upcoming').length} scheduled
          </p>
        </div>
      </div>

      {/* Appointments */}
      <div className="space-y-4">
        {appointments.map((appointment) => {
          const status = statusConfig[appointment.status];
          const StatusIcon = status.icon;

          return (
            <div
              key={appointment.id}
              className={cn(
                "bg-card rounded-elderly-lg p-5 shadow-elderly border-2 transition-all duration-300 hover:shadow-elderly-md animate-scale-in",
                status.borderColor
              )}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Appointment Info */}
                <div className="flex-1">
                  {/* Status Badge */}
                  <div className={cn(
                    "inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4",
                    status.bgColor
                  )}>
                    <StatusIcon className={cn("w-4 h-4", status.textColor)} />
                    <span className={cn("text-elderly-sm font-bold", status.textColor)}>
                      {status.label}
                    </span>
                  </div>

                  {/* Doctor Info */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-elderly-lg font-bold text-foreground">
                        {appointment.doctorName}
                      </h3>
                      <p className="text-elderly-base text-muted-foreground">
                        {appointment.specialty}
                      </p>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="flex flex-wrap items-center gap-4 text-elderly-base">
                    <div className="flex items-center gap-2 text-foreground">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="font-semibold">{formatDate(appointment.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Clock className="w-5 h-5 text-primary" />
                      <span className="font-semibold">{appointment.time}</span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 mt-3 text-elderly-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{appointment.location}</span>
                  </div>
                </div>

                {/* Actions */}
                {appointment.status === 'upcoming' && (
                  <div className="flex flex-col gap-2">
                    <Button variant="default" size="lg">
                      View Details
                    </Button>
                    <Button variant="outline" size="lg">
                      Reschedule
                    </Button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Appointment Button */}
      <Button variant="elderlySecondary" className="w-full">
        <Calendar className="w-6 h-6 mr-3" />
        Book New Appointment
      </Button>
    </div>
  );
};

export default AppointmentList;
