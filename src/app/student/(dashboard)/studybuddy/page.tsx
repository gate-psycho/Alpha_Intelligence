
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function StudyBuddyPage() {
  return (
    <div className="flex flex-col p-4 sm:p-6 lg:p-8 h-[calc(100vh-theme(height.14))]">
      <header className="flex-shrink-0 mb-6">
        <h1 className="text-3xl font-bold font-headline">Study Buddy</h1>
        <p className="text-muted-foreground">Your AI-powered study partner.</p>
      </header>
      <main className="flex-1 overflow-hidden rounded-lg border">
        <iframe
          src="https://firstimeonline.blogspot.com/"
          className="w-full h-full border-0"
          title="Study Buddy"
        ></iframe>
      </main>
      <div className="mt-6 flex-shrink-0">
          <Button asChild variant="outline">
            <Link href="/student/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
      </div>
    </div>
  );
}
