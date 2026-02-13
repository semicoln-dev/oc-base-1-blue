import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ShieldAlert } from 'lucide-react';

export const AgeGate: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem('meka_age_verified');
    if (!verified) {
      setIsVisible(true);
    }
  }, []);

  const handleVerify = () => {
    localStorage.setItem('meka_age_verified', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4">
      <div className="max-w-md w-full bg-meka-card border border-meka-blue/30 rounded-lg p-8 text-center shadow-[0_0_50px_rgba(56,189,248,0.2)]">
        <div className="flex justify-center mb-6 text-meka-blue">
          <ShieldAlert size={64} />
        </div>
        <h2 className="text-2xl font-bold mb-4 text-white">Age Verification Required</h2>
        <p className="text-gray-400 mb-8">
          You must be 18 years or older to access Meka Games. This is a social casino demo with virtual currency only. No real money gambling involved.
        </p>
        <div className="flex flex-col gap-4">
          <Button variant="primary" fullWidth onClick={handleVerify}>
            I am 18+ Years Old
          </Button>
          <a href="https://google.com" className="text-sm text-gray-500 hover:text-white underline">
            I am under 18
          </a>
        </div>
      </div>
    </div>
  );
};