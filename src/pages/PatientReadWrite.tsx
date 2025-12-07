import React, { useState } from 'react';
import Header from '@/components/Header';
import ChatAssistant from '@/components/ChatAssistant';
import MedicineCard from '@/components/MedicineCard';
import ReminderSection from '@/components/ReminderSection';
import NearbyClinicsSection from '@/components/NearbyClinicsSection';
import { mockMedicines } from '@/data/mockData';
import { Medicine } from '@/types';
import { useToast } from '@/hooks/use-toast';

const PatientReadWrite: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>(mockMedicines);
  const { toast } = useToast();

  const handleMarkTaken = (id: string) => {
    setMedicines(prev =>
      prev.map(med =>
        med.id === id ? { ...med, status: 'completed' as const } : med
      )
    );
    
    const medicine = medicines.find(m => m.id === id);
    toast({
      title: "Medicine Marked as Taken",
      description: `${medicine?.name} has been marked as taken.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        title="Patient Dashboard" 
        subtitle="Reading & Writing Mode" 
      />
      
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-88px)]">
        {/* Left Side - Chat Assistant */}
        <aside className="w-full lg:w-[400px] xl:w-[450px] lg:border-r border-border lg:sticky lg:top-[88px] lg:h-[calc(100vh-88px)]">
          <ChatAssistant className="h-full lg:h-full" />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 space-y-8 overflow-y-auto">
          {/* Medicines Section */}
          <section>
            <h2 className="text-elderly-2xl font-bold text-foreground mb-6">
              Your Medications Today
            </h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {medicines.map((medicine) => (
                <MedicineCard
                  key={medicine.id}
                  medicine={medicine}
                  onMarkTaken={handleMarkTaken}
                />
              ))}
            </div>
          </section>

          {/* Reminders Section */}
          <section>
            <ReminderSection medicines={medicines} />
          </section>

          {/* Nearby Clinics Section */}
          <section>
            <NearbyClinicsSection />
          </section>
        </main>
      </div>
    </div>
  );
};

export default PatientReadWrite;
