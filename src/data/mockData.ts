import { Medicine, Clinic, Appointment, PatientStats } from '@/types';

export const mockMedicines: Medicine[] = [
  {
    id: '1',
    name: 'Metformin',
    dosage: '500mg',
    timing: 'Morning - After Breakfast',
    status: 'completed',
    nextReminder: '8:00 PM Today',
    instructions: 'Take with food to reduce stomach upset',
    warnings: ['May cause nausea initially', 'Monitor blood sugar regularly'],
  },
  {
    id: '2',
    name: 'Lisinopril',
    dosage: '10mg',
    timing: 'Morning - Before Breakfast',
    status: 'pending',
    nextReminder: '7:00 AM Tomorrow',
    instructions: 'Take on an empty stomach',
    warnings: ['May cause dizziness', 'Avoid potassium supplements'],
  },
  {
    id: '3',
    name: 'Atorvastatin',
    dosage: '20mg',
    timing: 'Night - Before Sleep',
    status: 'pending',
    nextReminder: '9:00 PM Today',
    instructions: 'Take at the same time each day',
    warnings: ['Report muscle pain immediately'],
  },
  {
    id: '4',
    name: 'Aspirin',
    dosage: '81mg',
    timing: 'Morning - With Breakfast',
    status: 'missed',
    nextReminder: '8:00 AM Tomorrow',
    instructions: 'Take with food',
    warnings: ['May increase bleeding risk'],
  },
];

export const mockClinics: Clinic[] = [
  {
    id: '1',
    name: 'City Medical Center',
    address: '123 Health Street, Medical District',
    phone: '+1 (555) 123-4567',
    distance: '0.8 km',
    rating: 4.8,
    type: 'hospital',
  },
  {
    id: '2',
    name: 'Family Care Clinic',
    address: '456 Wellness Ave, Downtown',
    phone: '+1 (555) 234-5678',
    distance: '1.2 km',
    rating: 4.6,
    type: 'clinic',
  },
  {
    id: '3',
    name: 'HealthPlus Pharmacy',
    address: '789 Medicine Road, East Side',
    phone: '+1 (555) 345-6789',
    distance: '0.5 km',
    rating: 4.9,
    type: 'pharmacy',
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'General Physician',
    date: '2024-12-10',
    time: '10:00 AM',
    location: 'City Medical Center',
    status: 'upcoming',
  },
  {
    id: '2',
    doctorName: 'Dr. Michael Chen',
    specialty: 'Cardiologist',
    date: '2024-12-15',
    time: '2:30 PM',
    location: 'Heart Care Clinic',
    status: 'upcoming',
  },
  {
    id: '3',
    doctorName: 'Dr. Emily Williams',
    specialty: 'Endocrinologist',
    date: '2024-11-25',
    time: '11:00 AM',
    location: 'Diabetes Center',
    status: 'completed',
  },
];

export const mockPatientStats: PatientStats = {
  totalTablets: 4,
  tabletsTaken: 1,
  tabletsMissed: 1,
  tabletsPending: 2,
  adherenceRate: 75,
};

export const mockChatResponses: Record<string, string> = {
  default: "Hello! I'm your medical assistant. I can help you with your medications, explain prescriptions, or answer health-related questions. How can I help you today?",
  medication: "Based on your prescription, you have 4 medications to take today. Would you like me to explain any of them in detail?",
  reminder: "Your next medication reminder is for Atorvastatin (20mg) at 9:00 PM today. Would you like me to set an additional reminder?",
  prescription: "I can help you understand your prescription. Please upload an image of your prescription, and I'll extract the details for you.",
};
