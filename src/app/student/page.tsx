
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, GraduationCap, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Captcha } from '@/components/common/Captcha';

export default function StudentLoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = React.useState(false);

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isCaptchaVerified) return;
    setIsLoading(true);
    // Simulate a network request
    setTimeout(() => {
      router.push('/student/dashboard');
    }, 1000);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-8">
      <div className="mb-8 text-center">
        <div className="flex justify-center items-center mb-4">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <GraduationCap className="size-10" />
          </div>
        </div>
        <h1 className="text-4xl font-bold font-headline text-primary">Student Portal</h1>
        <p className="text-muted-foreground mt-2">Sign in to access your dashboard.</p>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>Enter your student credentials below.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="student@example.com" required disabled={isLoading} defaultValue="student@example.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input id="password" type={showPassword ? "text" : "password"} required disabled={isLoading} defaultValue="password" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
             <Captcha onVerify={setIsCaptchaVerified} />
            <Button type="submit" className="w-full" disabled={isLoading || !isCaptchaVerified}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {isLoading ? 'Verifying...' : 'Login'}
            </Button>
          </form>
           <Button variant="outline" asChild className="mt-4 w-full">
              <Link href="/">
                <ArrowLeft className="mr-2"/>
                Back to Role Selection
              </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
