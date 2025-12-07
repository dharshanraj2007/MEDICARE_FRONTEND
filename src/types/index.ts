export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  status: 'pending' | 'completed' | 'missed';
  nextReminder?: string;
  instructions?: string;
  warnings?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
  type: 'clinic' | 'hospital' | 'pharmacy';
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface PrescriptionData {
  medicines: Medicine[];
  doctorName: string;
  date: string;
  notes?: string;
}

export interface PatientStats {
  totalTablets: number;
  tabletsTaken: number;
  tabletsMissed: number;
  tabletsPending: number;
  adherenceRate: number;
}
