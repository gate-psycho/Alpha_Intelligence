
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function RoadmapPredictorPage() {
  return (
    <div className="flex flex-col h-screen">
      <header className="flex items-center p-4 border-b">
        <Button asChild variant="outline">
          <Link href="/student/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
        <h1 className="text-xl font-semibold ml-4">Roadmap Predictor</h1>
      </header>
      <main className="flex-1">
        <iframe
          src="https://survey-roadmap-2.netlify.app/"
          className="w-full h-full border-0"
          title="Roadmap Predictor"
        ></iframe>
      </main>
    </div>
  );
}
