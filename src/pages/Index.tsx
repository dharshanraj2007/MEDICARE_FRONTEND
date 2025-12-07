import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Mic, Heart, Stethoscope, Sparkles } from 'lucide-react';
import RoleCard from '@/components/RoleCard';
import Header from '@/components/Header';

const Index: React.FC = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: 'Patient: Reading & Writing',
      description: 'View medications, chat with AI assistant, and manage your health with text input',
      icon: BookOpen,
      path: '/patient-readwrite',
      gradientClass: 'gradient-primary',
      glowClass: 'hover:shadow-glow-primary',
    },
    {
      title: 'Patient: Speaking Only',
      description: 'Voice-controlled interface - just speak to manage your medications',
      icon: Mic,
      path: '/patient-voice',
      gradientClass: 'gradient-coral',
      glowClass: 'hover:shadow-glow-coral',
    },
    {
      title: 'Care Taker',
      description: 'Monitor patient medication, track progress, and manage emergency contacts',
      icon: Heart,
      path: '/caretaker',
      gradientClass: 'gradient-violet',
      glowClass: 'hover:shadow-glow-violet',
    },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 gradient-primary opacity-10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 gradient-coral opacity-10 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 gradient-violet opacity-5 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
      
      <Header title="MediCare Assistant" subtitle="Your Health Companion" showBack={false} />
      
      <main className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        {/* Welcome Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="relative w-32 h-32 mx-auto mb-8">
            {/* Animated rings */}
            <div className="absolute inset-0 rounded-full gradient-hero opacity-20 animate-pulse-ring" />
            <div className="absolute inset-2 rounded-full gradient-hero opacity-30 animate-pulse-ring animation-delay-300" />
            <div className="relative w-full h-full rounded-full gradient-hero flex items-center justify-center shadow-glow-primary">
              <Stethoscope className="w-16 h-16 text-white drop-shadow-lg" />
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-warning animate-bounce-subtle" />
            <span className="text-elderly-sm font-bold text-warning uppercase tracking-wider">AI-Powered Health Assistant</span>
            <Sparkles className="w-6 h-6 text-warning animate-bounce-subtle" />
          </div>
          
          <h1 className="text-elderly-3xl font-extrabold text-foreground mb-4">
            Welcome to <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-transparent bg-clip-text">MediCare</span>
          </h1>
          <p className="text-elderly-lg text-muted-foreground max-w-2xl mx-auto">
            Your personal medical assistant. Choose your role below to get started with medication management.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {roles.map((role, index) => (
            <div 
              key={role.path}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <RoleCard
                title={role.title}
                description={role.description}
                icon={role.icon}
                onClick={() => navigate(role.path)}
                gradientClass={role.gradientClass}
                glowClass={role.glowClass}
              />
            </div>
          ))}
        </div>

        {/* Help Section */}
        <div className="animate-slide-up" style={{ animationDelay: '450ms' }}>
          <div className="relative bg-card rounded-3xl p-8 max-w-3xl mx-auto shadow-elderly-md border border-border/50 overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-64 h-64 gradient-mint opacity-10 blur-3xl rounded-full" />
            
            <h2 className="text-elderly-xl font-extrabold text-foreground mb-4 flex items-center gap-3">
              <span className="w-12 h-12 rounded-2xl gradient-mint flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </span>
              Need Help Getting Started?
            </h2>
            <p className="text-elderly-base text-muted-foreground mb-6">
              If you have trouble reading small text, choose <strong className="text-coral">"Speaking Only"</strong> mode. 
              The app will read everything out loud and respond to your voice commands.
            </p>
            <div className="flex flex-wrap gap-4 text-elderly-sm">
              <span className="flex items-center gap-3 bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                Large buttons for easy tapping
              </span>
              <span className="flex items-center gap-3 bg-coral/10 text-coral font-semibold px-4 py-2 rounded-full">
                <div className="w-3 h-3 rounded-full bg-coral animate-pulse" />
                Voice control available
              </span>
              <span className="flex items-center gap-3 bg-warning/10 text-warning font-semibold px-4 py-2 rounded-full">
                <div className="w-3 h-3 rounded-full bg-warning animate-pulse" />
                Medication reminders
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-elderly-sm text-muted-foreground border-t border-border/50 mt-12 relative z-10">
        <p className="font-semibold">MediCare Assistant • Designed for Elderly Users</p>
        <p className="mt-1">Always consult your doctor for medical advice</p>
      </footer>
    </div>
  );
};

export default Index;