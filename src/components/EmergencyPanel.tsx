import React from 'react';
import { Phone, Users, AlertTriangle, Siren, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { handleEmergencyCall, handleSendAlert } from '@/lib/placeholderFunctions';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface EmergencyPanelProps {
  className?: string;
}

const EmergencyPanel: React.FC<EmergencyPanelProps> = ({ className }) => {
  const { toast } = useToast();

  const handleCall = async (type: 'doctor' | 'family' | 'emergency') => {
    try {
      await handleEmergencyCall(type);
      toast({
        title: "Calling...",
        description: `Initiating call to ${type === 'doctor' ? 'family doctor' : type === 'family' ? 'emergency contact' : 'emergency services'}`,
      });
    } catch (error) {
      toast({
        title: "Call failed",
        description: "Unable to initiate call. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleAlert = async () => {
    try {
      await handleSendAlert("Patient needs assistance");
      toast({
        title: "Alert sent",
        description: "Your emergency contact has been notified.",
      });
    } catch (error) {
      toast({
        title: "Alert failed",
        description: "Unable to send alert. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className={cn("relative bg-card rounded-3xl p-6 shadow-elderly-md border-2 border-destructive/30 overflow-hidden", className)}>
      {/* Decorative gradient */}
      <div className="absolute -top-10 -right-10 w-40 h-40 gradient-coral opacity-15 blur-3xl rounded-full" />

      {/* Header */}
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="w-14 h-14 rounded-2xl gradient-coral flex items-center justify-center shadow-lg">
          <Shield className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-elderly-xl font-extrabold text-foreground">Emergency Access</h2>
          <p className="text-elderly-sm text-muted-foreground">Quick access to help</p>
        </div>
      </div>

      {/* Emergency Buttons */}
      <div className="space-y-4 relative z-10">
        {/* Call Family Doctor */}
        <Button
          variant="outline"
          className="w-full justify-start gap-4 border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 rounded-2xl h-auto py-4 transition-all duration-300"
          onClick={() => handleCall('doctor')}
        >
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-md">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <p className="text-elderly-lg font-bold text-foreground">Call Family Doctor</p>
            <p className="text-elderly-sm text-muted-foreground">Dr. Sarah Johnson</p>
          </div>
        </Button>

        {/* Emergency Contact */}
        <Button
          variant="outline"
          className="w-full justify-start gap-4 border-2 border-warning/30 hover:bg-warning/10 hover:border-warning/50 rounded-2xl h-auto py-4 transition-all duration-300"
          onClick={() => handleCall('family')}
        >
          <div className="w-12 h-12 rounded-xl gradient-sunset flex items-center justify-center shadow-md">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <p className="text-elderly-lg font-bold text-foreground">Emergency Contact</p>
            <p className="text-elderly-sm text-muted-foreground">Family Member</p>
          </div>
        </Button>

        {/* Send Alert */}
        <Button
          variant="outline"
          className="w-full justify-start gap-4 border-2 border-info/30 hover:bg-info/10 hover:border-info/50 rounded-2xl h-auto py-4 transition-all duration-300"
          onClick={handleAlert}
        >
          <div className="w-12 h-12 rounded-xl bg-info flex items-center justify-center shadow-md">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <p className="text-elderly-lg font-bold text-foreground">Send Alert</p>
            <p className="text-elderly-sm text-muted-foreground">Notify caretaker</p>
          </div>
        </Button>

        {/* Call Emergency */}
        <Button
          className="w-full gradient-coral text-white border-0 hover:opacity-90 rounded-2xl h-auto py-5 shadow-lg shadow-coral/30"
          onClick={() => handleCall('emergency')}
        >
          <Siren className="w-8 h-8 mr-4 animate-pulse" />
          <div className="text-left">
            <p className="text-elderly-xl font-bold">Call Emergency (911)</p>
            <p className="text-elderly-sm opacity-90">For medical emergencies</p>
          </div>
        </Button>
      </div>

      {/* Info */}
      <p className="text-elderly-sm text-muted-foreground text-center mt-5 relative z-10">
        Help is always just a tap away
      </p>
    </div>
  );
};

export default EmergencyPanel;