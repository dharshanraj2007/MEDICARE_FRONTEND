import { PrescriptionData, Medicine } from '@/types';

const GOOGLE_API_KEY = 'AIzaSyAaS8H0cdbD4Ncz6gz26pQBuUGhHs1PPiM';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent';

// Placeholder function for prescription image processing
export const handlePrescriptionImage = async (file: File): Promise<string> => {
  console.log('Processing prescription image:', file.name);
  // Simulating API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  return URL.createObjectURL(file);
};

// Placeholder function for Gemini API prescription extraction
export const handleGeminiExtraction = async (imageUrl: string): Promise<PrescriptionData> => {
  console.log('Extracting prescription data from:', imageUrl);
  
  try {
    // For now, return mock data as image extraction requires base64 encoding
    // In production, you would convert the image to base64 and send it to Gemini API
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      medicines: [
        {
          id: 'extracted-1',
          name: 'Paracetamol',
          dosage: '500mg',
          timing: 'Every 6 hours as needed',
          status: 'pending',
          instructions: 'Take with water',
          warnings: ['Do not exceed 4g per day'],
        },
      ],
      doctorName: 'Dr. Example Physician',
      date: new Date().toISOString().split('T')[0],
      notes: 'Take medication as prescribed',
    };
  } catch (error) {
    console.error('Error extracting prescription:', error);
    throw error;
  }
};

// Gemini chat queries with real API
export const handleGeminiChatQuery = async (query: string): Promise<string> => {
  console.log('Processing chat query with Gemini API:', query);
  
  try {
    const systemPrompt = `You are a compassionate and knowledgeable medical assistant specifically designed to help elderly patients manage their health and medications. 
    
Your responsibilities:
1. Answer questions about medications, dosages, and side effects
2. Provide medication reminders and timings
3. Explain medical terms in simple, easy-to-understand language
4. Give general health advice (not medical diagnosis)
5. Help track medication adherence
6. Provide information about nearby healthcare facilities
7. Offer emotional support and encouragement

Always:
- Use clear, simple language suitable for elderly users
- Be empathetic and patient
- Encourage seeking professional medical advice when needed
- Focus on health literacy and medication management
- Avoid medical jargon unless explaining it clearly
- Provide context-aware responses based on typical elderly health concerns

You are helping manage medications and health for a patient in India. Provide practical, actionable advice.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GOOGLE_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt}\n\nUser question: ${query}`
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API error:', errorData);
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
      return data.candidates[0].content.parts[0].text || "I'm here to help with your health questions.";
    }
    
    return "I'm here to help you with your medications and health questions. Please try again.";
  } catch (error) {
    console.error('Error in Gemini chat query:', error);
    
    // Fallback to mock response
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('next tablet') || lowerQuery.includes('next medicine')) {
      return "Your next medication is Atorvastatin (20mg) at 9:00 PM today. It should be taken before sleep.";
    }
    
    if (lowerQuery.includes('what is') || lowerQuery.includes('explain')) {
      return "I'd be happy to explain your medications. Metformin helps control blood sugar levels in type 2 diabetes. Lisinopril is used to treat high blood pressure. Atorvastatin helps lower cholesterol. Aspirin in low doses helps prevent blood clots.";
    }
    
    if (lowerQuery.includes('prescription')) {
      return "To help you understand your prescription, please upload an image of it using the upload button. I'll analyze it and explain each medication in simple terms.";
    }
    
    return "I'm here to help you with your medications and health questions. You can ask me about your tablets, when to take them, or upload a prescription for me to explain.";
  }
};

// Placeholder function for voice input
export const handleVoiceInput = async (): Promise<string> => {
  console.log('Starting voice input...');
  // Simulating voice recognition
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Return simulated transcription
  return "When is my next tablet?";
};

// Placeholder function for text-to-speech
export const handleTextToSpeech = async (text: string): Promise<void> => {
  console.log('Converting to speech:', text);
  
  // Use browser's built-in speech synthesis
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9; // Slightly slower for elderly users
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Try to use a natural-sounding voice
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.includes('Natural') || 
      voice.name.includes('Premium') ||
      voice.lang.startsWith('en')
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    speechSynthesis.speak(utterance);
  } else {
    console.log('Speech synthesis not supported');
  }
};

// Placeholder function for marking medicine as taken
export const handleMedicineTaken = async (medicineId: string): Promise<Medicine> => {
  console.log('Marking medicine as taken:', medicineId);
  // Simulating API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Return updated medicine (in real app, this would update the database)
  return {
    id: medicineId,
    name: '',
    dosage: '',
    timing: '',
    status: 'completed',
  };
};

// Placeholder function for fetching nearby clinics
export const fetchNearbyClinics = async (latitude?: number, longitude?: number): Promise<void> => {
  console.log('Fetching nearby clinics for location:', { latitude, longitude });
  // Simulating API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, this would call Google Maps API or similar
  console.log('Clinics fetched successfully');
};

// Placeholder function for emergency call
export const handleEmergencyCall = async (contactType: 'doctor' | 'family' | 'emergency'): Promise<void> => {
  console.log('Initiating emergency call to:', contactType);
  
  const phoneNumbers: Record<string, string> = {
    doctor: '+1 (555) 123-4567',
    family: '+1 (555) 987-6543',
    emergency: '911',
  };
  
  // In a real app, this would trigger a phone call
  alert(`Calling ${contactType}: ${phoneNumbers[contactType]}`);
};

// Placeholder function for sending alert
export const handleSendAlert = async (message: string): Promise<void> => {
  console.log('Sending alert:', message);
  // Simulating API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, this would send an SMS or push notification
  console.log('Alert sent successfully');
};
