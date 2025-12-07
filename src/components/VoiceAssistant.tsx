import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { handleVoiceInput, handleTextToSpeech, handleGeminiChatQuery } from '@/lib/placeholderFunctions';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface VoiceAssistantProps {
  onTranscription?: (text: string) => void;
  className?: string;
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onTranscription, className }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastQuery, setLastQuery] = useState('');
  const [lastResponse, setLastResponse] = useState('');
  const [showBubble, setShowBubble] = useState(false);
  const { toast } = useToast();

  const startListening = async () => {
    setIsListening(true);
    setShowBubble(true);
    
    try {
      // Check for speech recognition support
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        recognition.onresult = async (event: any) => {
          const transcript = event.results[0][0].transcript;
          setLastQuery(transcript);
          setIsListening(false);
          setIsProcessing(true);
          
          if (onTranscription) {
            onTranscription(transcript);
          }
          
          // Get AI response
          try {
            const response = await handleGeminiChatQuery(transcript);
            setLastResponse(response);
            setIsProcessing(false);
            
            // Speak the response
            await speakResponse(response);
          } catch (error) {
            setIsProcessing(false);
            toast({
              title: "Error",
              description: "Failed to get response. Please try again.",
              variant: "destructive",
            });
          }
        };
        
        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
          toast({
            title: "Voice Error",
            description: "Could not recognize speech. Please try again.",
            variant: "destructive",
          });
        };
        
        recognition.onend = () => {
          setIsListening(false);
        };
        
        recognition.start();
      } else {
        // Fallback to placeholder function
        const transcript = await handleVoiceInput();
        setLastQuery(transcript);
        setIsListening(false);
        setIsProcessing(true);
        
        if (onTranscription) {
          onTranscription(transcript);
        }
        
        const response = await handleGeminiChatQuery(transcript);
        setLastResponse(response);
        setIsProcessing(false);
        await speakResponse(response);
      }
    } catch (error) {
      setIsListening(false);
      toast({
        title: "Error",
        description: "Voice input not available. Please try typing instead.",
        variant: "destructive",
      });
    }
  };

  const speakResponse = async (text: string) => {
    setIsSpeaking(true);
    try {
      await handleTextToSpeech(text);
      // Wait for speech to complete
      await new Promise<void>((resolve) => {
        const checkSpeaking = setInterval(() => {
          if (!speechSynthesis.speaking) {
            clearInterval(checkSpeaking);
            resolve();
          }
        }, 100);
      });
    } catch (error) {
      console.error('TTS error:', error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const closeBubble = () => {
    stopSpeaking();
    setShowBubble(false);
    setLastQuery('');
    setLastResponse('');
  };

  return (
    <>
      {/* Floating Voice Button */}
      <div className={cn("fixed bottom-8 right-8 z-50", className)}>
        <Button
          variant="voice"
          size="iconXl"
          onClick={startListening}
          disabled={isListening || isProcessing}
          className={cn(
            "shadow-elderly-lg",
            isListening && "animate-pulse bg-destructive"
          )}
        >
          {isListening ? (
            <Mic className="w-10 h-10 animate-pulse" />
          ) : isProcessing ? (
            <Loader2 className="w-10 h-10 animate-spin" />
          ) : (
            <Mic className="w-10 h-10" />
          )}
        </Button>
        
        {/* Label */}
        <div className={cn(
          "absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap",
          "bg-foreground text-background px-4 py-2 rounded-full text-elderly-sm font-semibold",
          "shadow-elderly transition-all duration-300",
          isListening ? "bg-destructive" : "bg-primary"
        )}>
          {isListening ? "Listening..." : isProcessing ? "Processing..." : "Tap to Speak"}
        </div>
      </div>

      {/* Voice Conversation Bubble */}
      {showBubble && (lastQuery || lastResponse) && (
        <div className={cn(
          "fixed bottom-32 right-8 w-96 max-w-[calc(100vw-4rem)] z-40",
          "bg-card rounded-elderly-lg shadow-elderly-lg border-2 border-primary/20",
          "animate-scale-in overflow-hidden"
        )}>
          {/* Header */}
          <div className="bg-primary p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center",
                isSpeaking ? "bg-success" : "bg-primary-foreground/20"
              )}>
                {isSpeaking ? (
                  <Volume2 className="w-5 h-5 text-success-foreground animate-pulse" />
                ) : (
                  <Mic className="w-5 h-5 text-primary-foreground" />
                )}
              </div>
              <span className="text-elderly-base font-bold text-primary-foreground">
                Voice Assistant
              </span>
            </div>
            <button
              onClick={closeBubble}
              className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
            >
              <X className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 space-y-4 max-h-80 overflow-y-auto">
            {/* User Query */}
            {lastQuery && (
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground p-4 rounded-elderly max-w-[85%]">
                  <p className="text-elderly-sm font-semibold mb-1">You said:</p>
                  <p className="text-elderly-base">"{lastQuery}"</p>
                </div>
              </div>
            )}

            {/* Processing Indicator */}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-muted p-4 rounded-elderly">
                  <Loader2 className="w-6 h-6 animate-spin text-primary" />
                </div>
              </div>
            )}

            {/* Assistant Response */}
            {lastResponse && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground p-4 rounded-elderly max-w-[85%]">
                  <p className="text-elderly-sm font-semibold mb-1 text-primary">Assistant:</p>
                  <p className="text-elderly-base whitespace-pre-wrap">{lastResponse}</p>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          {lastResponse && (
            <div className="p-4 border-t border-border flex gap-3">
              <Button
                variant={isSpeaking ? "destructive" : "outline"}
                size="lg"
                className="flex-1"
                onClick={isSpeaking ? stopSpeaking : () => speakResponse(lastResponse)}
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-5 h-5 mr-2" />
                    Stop Speaking
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5 mr-2" />
                    Repeat Answer
                  </>
                )}
              </Button>
              <Button
                variant="default"
                size="lg"
                onClick={startListening}
                disabled={isListening || isProcessing}
              >
                <Mic className="w-5 h-5" />
              </Button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default VoiceAssistant;
