'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CaptchaProps {
  onVerify: (isVerified: boolean) => void;
}

const generateCaptcha = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let captcha = '';
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
};

export function Captcha({ onVerify }: CaptchaProps) {
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');

  const refreshCaptcha = useCallback(() => {
    setCaptchaText(generateCaptcha());
    setUserInput('');
    onVerify(false);
  }, [onVerify]);

  useEffect(() => {
    refreshCaptcha();
  }, [refreshCaptcha]);

  useEffect(() => {
    onVerify(userInput.toLowerCase() === captchaText.toLowerCase() && captchaText !== '');
  }, [userInput, captchaText, onVerify]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };

  return (
    <div className="space-y-2">
        <div className="flex justify-between items-center">
            <Label htmlFor="captcha">Captcha</Label>
             <Button
                variant="ghost"
                size="sm"
                type="button"
                onClick={refreshCaptcha}
                aria-label="Refresh captcha"
             >
                <RefreshCw className="h-4 w-4" />
             </Button>
        </div>
        <div className="flex items-center justify-center p-4 bg-muted rounded-md border select-none">
            <span 
                className="text-2xl font-bold tracking-widest"
                style={{
                    fontFamily: "'Courier New', Courier, monospace",
                    textDecoration: 'line-through',
                    textDecorationColor: 'hsl(var(--primary))',
                    textDecorationThickness: '2px',
                    color: 'hsl(var(--foreground))',
                    userSelect: 'none',
                }}
            >
                {captchaText}
            </span>
        </div>
        <Input
            id="captcha"
            type="text"
            placeholder="Enter captcha text"
            value={userInput}
            onChange={handleInputChange}
            required
            autoComplete="off"
        />
    </div>
  );
}
