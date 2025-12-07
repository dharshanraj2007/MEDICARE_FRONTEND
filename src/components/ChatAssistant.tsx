import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Upload, Loader2, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChatMessage } from '@/types';
import { handleGeminiChatQuery, handlePrescriptionImage, handleGeminiExtraction } from '@/lib/placeholderFunctions';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface ChatAssistantProps {
  className?: string;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ className }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! 👋 I'm your medical assistant. I can help you with your medications, explain prescriptions, or answer health questions. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() && !uploadedImage) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input || 'Analyze this prescription',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let response: string;
      
      if (uploadedImage) {
        const extractedData = await handleGeminiExtraction(uploadedImage);
        response = `I've analyzed your prescription from Dr. ${extractedData.doctorName}.\n\n**Medications found:**\n`;
        extractedData.medicines.forEach(med => {
          response += `\n• **${med.name}** - ${med.dosage}\n  Timing: ${med.timing}\n  Instructions: ${med.instructions || 'Follow doctor\'s advice'}`;
        });
        response += "\n\nWould you like me to explain any of these medications in more detail?";
        setUploadedImage(null);
      } else {
        response = await handleGeminiChatQuery(input);
      }

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file",
        description: "Please upload an image file.",
        variant: "destructive",
      });
      return;
    }

    try {
      const imageUrl = await handlePrescriptionImage(file);
      setUploadedImage(imageUrl);
      toast({
        title: "Image uploaded",
        description: "Click send to analyze the prescription.",
      });
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={cn("flex flex-col h-full bg-card rounded-3xl shadow-elderly-lg overflow-hidden border border-border/50", className)}>
      {/* Header */}
      <div className="gradient-hero p-5 flex items-center gap-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm shadow-lg">
          <Bot className="w-7 h-7 text-white" />
        </div>
        <div className="relative z-10">
          <h3 className="text-elderly-lg font-extrabold text-white flex items-center gap-2">
            AI Assistant
            <Sparkles className="w-5 h-5 animate-bounce-subtle" />
          </h3>
          <p className="text-elderly-sm text-white/80">Always here to help</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-muted/30 to-background">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-3 animate-slide-up",
              message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            )}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md",
                message.role === 'user' ? 'gradient-sunset' : 'gradient-primary'
              )}
            >
              {message.role === 'user' ? (
                <User className="w-5 h-5 text-white" />
              ) : (
                <Bot className="w-5 h-5 text-white" />
              )}
            </div>
            <div
              className={cn(
                "max-w-[80%] p-4 rounded-2xl text-elderly-base shadow-md",
                message.role === 'user'
                  ? 'gradient-sunset text-white'
                  : 'bg-card text-foreground border border-border/50'
              )}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              <span className={cn(
                "text-xs mt-2 block",
                message.role === 'user' ? 'text-white/70' : 'text-muted-foreground'
              )}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-card p-4 rounded-2xl border border-border/50 shadow-md">
              <div className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <span className="text-muted-foreground">Thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Uploaded Image Preview */}
      {uploadedImage && (
        <div className="px-5 py-3 border-t border-border/50 bg-muted/30">
          <div className="relative inline-block">
            <img
              src={uploadedImage}
              alt="Prescription"
              className="h-20 rounded-xl border-2 border-primary/30 shadow-md"
            />
            <button
              onClick={() => setUploadedImage(null)}
              className="absolute -top-2 -right-2 w-7 h-7 gradient-coral text-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 border-t border-border/50 bg-card">
        <div className="flex items-end gap-3">
          {/* File Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            variant="outline"
            size="icon"
            className="h-14 w-14 rounded-2xl flex-shrink-0 border-2 hover:border-primary hover:bg-primary/10 transition-all duration-300"
            onClick={() => fileInputRef.current?.click()}
            title="Upload Prescription"
          >
            <Upload className="w-6 h-6" />
          </Button>

          {/* Text Input */}
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your question here..."
              className={cn(
                "w-full min-h-[56px] max-h-32 p-4 pr-14 rounded-2xl border-2 border-input",
                "bg-background text-foreground text-elderly-base resize-none",
                "focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20",
                "placeholder:text-muted-foreground transition-all duration-300"
              )}
              rows={1}
            />
          </div>

          {/* Send Button */}
          <Button
            size="icon"
            className="h-14 w-14 rounded-2xl flex-shrink-0 gradient-primary hover:opacity-90 shadow-lg shadow-primary/30 transition-all duration-300"
            onClick={handleSend}
            disabled={isLoading || (!input.trim() && !uploadedImage)}
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Send className="w-6 h-6" />
            )}
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground mt-3 text-center font-medium">
          Press Enter to send • Upload prescription images for analysis
        </p>
      </div>
    </div>
  );
};

export default ChatAssistant;