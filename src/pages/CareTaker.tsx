import React, { useState } from 'react';
import { Pill, CheckCircle, AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import Header from '@/components/Header';
import StatsCard from '@/components/StatsCard';
import ProgressRing from '@/components/ProgressRing';
import EmergencyPanel from '@/components/EmergencyPanel';
import AppointmentList from '@/components/AppointmentList';
import NearbyClinicsSection from '@/components/NearbyClinicsSection';
import MedicineCard from '@/components/MedicineCard';
import { mockMedicines, mockPatientStats } from '@/data/mockData';
import { Medicine, PatientStats } from '@/types';
import { useToast } from '@/hooks/use-toast';

const CareTaker: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>(mockMedicines);
  const [stats, setStats] = useState<PatientStats>(mockPatientStats);
  const { toast } = useToast();

  const handleMarkTaken = (id: string) => {
    setMedicines(prev =>
      prev.map(med =>
        med.id === id ? { ...med, status: 'completed' as const } : med
      )
    );
    
    // Update stats
    setStats(prev => ({
      ...prev,
      tabletsTaken: prev.tabletsTaken + 1,
      tabletsPending: prev.tabletsPending - 1,
      adherenceRate: Math.round(((prev.tabletsTaken + 1) / prev.totalTablets) * 100),
    }));

    const medicine = medicines.find(m => m.id === id);
    toast({
      title: "Medicine Recorded",
      description: `${medicine?.name} has been marked as taken for the patient.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        title="Care Taker Dashboard" 
        subtitle="Monitor Patient Health" 
      />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <section>
          <h2 className="text-elderly-2xl font-bold text-foreground mb-6">
            Today's Overview
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Tablets"
              value={stats.totalTablets}
              subtitle="For today"
              icon={Pill}
              gradientClass="gradient-primary"
            />
            <StatsCard
              title="Tablets Taken"
              value={stats.tabletsTaken}
              subtitle="Completed"
              icon={CheckCircle}
              gradientClass="gradient-mint"
              trend={{ value: 25, isPositive: true }}
            />
            <StatsCard
              title="Tablets Pending"
              value={stats.tabletsPending}
              subtitle="Remaining"
              icon={Clock}
              gradientClass="gradient-sunset"
            />
            <StatsCard
              title="Tablets Missed"
              value={stats.tabletsMissed}
              subtitle="Needs attention"
              icon={AlertTriangle}
              gradientClass="gradient-coral"
            />
          </div>

          {/* Adherence Progress */}
          <div className="bg-card rounded-elderly-lg p-8 shadow-elderly">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h3 className="text-elderly-xl font-bold text-foreground mb-2">
                  Medication Adherence
                </h3>
                <p className="text-elderly-base text-muted-foreground mb-4">
                  Patient's medication compliance rate for today
                </p>
                <div className="flex items-center gap-4">
                  <TrendingUp className="w-6 h-6 text-success" />
                  <span className="text-elderly-lg font-semibold text-success">
                    Good Progress
                  </span>
                </div>
              </div>
              
              <ProgressRing
                progress={stats.adherenceRate}
                size={180}
                strokeWidth={14}
                label="Adherence"
                sublabel="Today's Rate"
                colorClass="auto"
              />
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Medication Status */}
            <section>
              <h2 className="text-elderly-2xl font-bold text-foreground mb-6">
                Patient Medications
              </h2>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {medicines.map((medicine) => (
                  <MedicineCard
                    key={medicine.id}
                    medicine={medicine}
                    onMarkTaken={handleMarkTaken}
                    showDetails={false}
                  />
                ))}
              </div>
            </section>

            {/* Appointments */}
            <section>
              <AppointmentList />
            </section>

            {/* Nearby Clinics */}
            <section>
              <NearbyClinicsSection />
            </section>
          </div>

          {/* Sidebar - Emergency Panel */}
          <div className="space-y-8">
            <EmergencyPanel />

            {/* Alerts Card */}
            <div className="bg-card rounded-elderly-lg p-6 shadow-elderly border-2 border-warning/30">
              <h3 className="text-elderly-xl font-bold text-foreground mb-4 flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-warning" />
                Alerts & Warnings
              </h3>
              
              <div className="space-y-4">
                {medicines.filter(m => m.status === 'missed').length > 0 && (
                  <div className="bg-destructive/10 rounded-elderly p-4 border border-destructive/20">
                    <p className="text-elderly-base font-semibold text-destructive">
                      {medicines.filter(m => m.status === 'missed').length} missed medication(s)
                    </p>
                    <p className="text-elderly-sm text-muted-foreground mt-1">
                      Please check on the patient
                    </p>
                  </div>
                )}

                {medicines.filter(m => m.status === 'pending').length > 0 && (
                  <div className="bg-warning/10 rounded-elderly p-4 border border-warning/20">
                    <p className="text-elderly-base font-semibold text-warning">
                      {medicines.filter(m => m.status === 'pending').length} medication(s) pending
                    </p>
                    <p className="text-elderly-sm text-muted-foreground mt-1">
                      Reminders are set
                    </p>
                  </div>
                )}

                {medicines.every(m => m.status === 'completed') && (
                  <div className="bg-success/10 rounded-elderly p-4 border border-success/20">
                    <p className="text-elderly-base font-semibold text-success">
                      All medications taken!
                    </p>
                    <p className="text-elderly-sm text-muted-foreground mt-1">
                      Great adherence today
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Notes */}
            <div className="bg-card rounded-elderly-lg p-6 shadow-elderly">
              <h3 className="text-elderly-xl font-bold text-foreground mb-4">
                Quick Notes
              </h3>
              <textarea
                placeholder="Add notes about the patient..."
                className="w-full h-32 p-4 rounded-elderly border-2 border-input bg-background text-foreground text-elderly-base resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CareTaker;
