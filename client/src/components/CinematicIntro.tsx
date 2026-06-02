import { useEffect, useState } from 'react';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if intro has already been shown in this session
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    
    if (hasSeenIntro) {
      setIsVisible(false);
      onComplete();
      return;
    }

    // Set session flag
    sessionStorage.setItem('hasSeenIntro', 'true');

    // Auto-complete after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  const splitName = (name: string) => {
    return name.split('').map((letter, index) => (
      <span key={index} className="letter">
        {letter}
      </span>
    ));
  };

  return (
    <>
      {/* Film grain overlay */}
      <div className="film-grain" />
      
      {/* Main intro container */}
      <div className="cinematic-intro intro-transition-out">
        {/* Golden letterbox line */}
        <div className="letterbox-line" />
        
        {/* Content container */}
        <div className="flex items-center justify-center relative z-10">
          {/* Photo with warm light bloom */}
          <div className="relative">
            <img
              src="/laksss.jpg"
              alt="Lakshana Sampath"
              className="intro-photo photo-breathe"
            />
          </div>
          
          {/* Name and subtitle */}
          <div className="ml-8 md:ml-12">
            <h1 className="intro-name ok-display">
              {splitName('Lakshana')}
            </h1>
            <p className="intro-subtitle ok-body">
              UI / UX Designer
            </p>
          </div>
        </div>
        
        {/* Page turn overlay */}
        <div className="page-turn-overlay" />
      </div>
    </>
  );
}