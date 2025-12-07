import React from 'react';
import { ArrowLeft, Home, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = true,
  className,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className={cn(
      "sticky top-0 z-40 border-b border-border/50 overflow-hidden",
      "bg-card/80 backdrop-blur-lg",
      className
    )}>
      {/* Gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 gradient-hero" />
      
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left - Back/Home Button */}
          <div className="flex items-center gap-4">
            {showBack && !isHome && (
              <Button
                variant="ghost"
                size="iconLg"
                onClick={() => navigate('/')}
                className="rounded-2xl hover:bg-primary/10 hover:text-primary"
              >
                <ArrowLeft className="w-7 h-7" />
              </Button>
            )}
            
            <div className="flex items-center gap-3">
              {isHome && (
                <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              )}
              <div>
                <h1 className="text-elderly-xl font-extrabold text-foreground">{title}</h1>
                {subtitle && (
                  <p className="text-elderly-sm text-muted-foreground">{subtitle}</p>
                )}
              </div>
            </div>
          </div>

          {/* Right - Home Button */}
          {!isHome && (
            <Button
              onClick={() => navigate('/')}
              className="gap-2 gradient-primary text-white border-0 hover:opacity-90 rounded-2xl shadow-lg"
              size="lg"
            >
              <Home className="w-5 h-5" />
              Home
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;