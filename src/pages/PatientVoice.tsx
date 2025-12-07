import React, { useState, useEffect } from 'react';
import { Mic, Volume2, Upload, Camera, Pill } from 'lucide-react';
import Header from '@/components/Header';
import ChatAssistant from '@/components/ChatAssistant';
import MedicineCard from '@/components/MedicineCard';
import ReminderSection from '@/components/ReminderSection';
import NearbyClinicsSection from '@/components/NearbyClinicsSection';
import VoiceAssistant from '@/components/VoiceAssistant';
import { Button } from '@/components/ui/button';
import { mockMedicines } from '@/data/mockData';
import { Medicine } from '@/types';
import { handleTextToSpeech } from '@/lib/placeholderFunctions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const PatientVoice: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>(mockMedicines);
  const [showChat, setShowChat] = useState(false);
  const { toast } = useToast();

  // Welcome message on load
  useEffect(() => {
    const welcomeMessage = "Welcome to MediCare Voice Mode. Tap the microphone button to ask me anything about your medications. You can say things like 'When is my next tablet?' or 'What is this medicine for?'";
    
    // Small delay to ensure page is loaded
    const timer = setTimeout(() => {
      handleTextToSpeech(welcomeMessage);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleMarkTaken = (id: string) => {
    setMedicines(prev =>
      prev.map(med =>
        med.id === id ? { ...med, status: 'completed' as const } : med
      )
    );
    
    const medicine = medicines.find(m => m.id === id);
    const message = `${medicine?.name} has been marked as taken. Great job!`;
    
    toast({
      title: "Medicine Marked as Taken",
      description: message,
    });

    // Speak confirmation
    handleTextToSpeech(message);
  };

  const handleVoiceTranscription = (text: string) => {
    // Log the transcription for debugging
    console.log('Voice transcription:', text);
  };

  const speakMedicineInfo = () => {
    const pendingMeds = medicines.filter(m => m.status === 'pending');
    const message = pendingMeds.length > 0
      ? `You have ${pendingMeds.length} medications pending. Your next medicine is ${pendingMeds[0].name}, ${pendingMeds[0].dosage}, to be taken ${pendingMeds[0].timing}.`
      : "All your medications for today have been taken. Well done!";
    
    handleTextToSpeech(message);
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header 
        title="Voice Mode" 
        subtitle="Speak to manage your health" 
      />
      
      {/* Voice Mode Banner */}
      <div className="bg-primary text-primary-foreground py-6 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Mic className="w-8 h-8 animate-pulse-gentle" />
            <h2 className="text-elderly-xl font-bold">Voice Control Active</h2>
          </div>
          <p className="text-elderly-base opacity-90 max-w-xl mx-auto">
            Tap the floating microphone button to speak. Ask about your medications, 
            get reminders, or request help anytime.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-220px)]">
        {/* Chat Panel - Toggleable on mobile */}
        <aside className={cn(
          "w-full lg:w-[400px] xl:w-[450px] lg:border-r border-border",
          "lg:sticky lg:top-[88px] lg:h-[calc(100vh-88px)]",
          showChat ? "block" : "hidden lg:block"
        )}>
          <ChatAssistant className="h-[500px] lg:h-full" />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 space-y-8">
          {/* Quick Voice Actions */}
          <section className="bg-card rounded-elderly-lg p-6 shadow-elderly">
            <h2 className="text-elderly-xl font-bold text-foreground mb-5 flex items-center gap-3">
              <Volume2 className="w-7 h-7 text-primary" />
              Quick Voice Commands
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button
                variant="elderlyOutline"
                className="justify-start"
                onClick={() => handleTextToSpeech("You can ask: When is my next tablet? What is Metformin for? Explain my prescription. Set a reminder.")}
              >
                <Volume2 className="w-6 h-6 mr-3" />
                What can I say?
              </Button>
              <Button
                variant="elderlyOutline"
                className="justify-start"
                onClick={speakMedicineInfo}
              >
                <Pill className="w-6 h-6 mr-3" />
                Read my medicines
              </Button>
            </div>
          </section>

          {/* Upload Options */}
          <section className="bg-card rounded-elderly-lg p-6 shadow-elderly">
            <h2 className="text-elderly-xl font-bold text-foreground mb-5">
              Upload Prescription
            </h2>
            <p className="text-elderly-base text-muted-foreground mb-5">
              Upload a photo of your prescription and I'll explain it to you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="elderly" className="flex-1 min-w-[200px]">
                <Upload className="w-6 h-6 mr-3" />
                Upload Image
              </Button>
              <Button variant="elderlySecondary" className="flex-1 min-w-[200px]">
                <Camera className="w-6 h-6 mr-3" />
                Take Photo
              </Button>
            </div>
          </section>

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

          {/* Reminders */}
          <section>
            <ReminderSection medicines={medicines} enableVoice={true} />
          </section>

          {/* Nearby Clinics */}
          <section>
            <NearbyClinicsSection />
          </section>

          {/* Toggle Chat Button - Mobile Only */}
          <div className="lg:hidden fixed bottom-32 left-4 z-40">
            <Button
              variant={showChat ? "default" : "outline"}
              size="iconLg"
              onClick={() => setShowChat(!showChat)}
              className="shadow-elderly-lg"
            >
              <Volume2 className="w-7 h-7" />
            </Button>
          </div>
        </main>
      </div>

      {/* Floating Voice Assistant */}
      <VoiceAssistant onTranscription={handleVoiceTranscription} />
    </div>
  );
};

export default PatientVoice;
