
'use client';
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Star, X } from 'lucide-react';
import type { Video } from '@/lib/types';

interface PlayerModalProps {
  video: Video;
  onClose: () => void;
  onComplete: (videoId: string, expReward: number) => void;
}

export function PlayerModal({ video, onClose, onComplete }: PlayerModalProps) {
  const [progress, setProgress] = useState(0);
  const canComplete = progress >= 95;
  const hasCompleted = useRef(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const progressInterval = setInterval(() => {
        setProgress(prev => {
            if (prev >= 100) {
                clearInterval(progressInterval);
                return 100;
            }
            return prev + 1;
        });
    }, 500);

    return () => {
      document.body.style.overflow = 'auto';
      clearInterval(progressInterval);
    };
  }, []);

  const handleCompleteClick = () => {
      if (!hasCompleted.current) {
          onComplete(video.id, video.expReward);
          hasCompleted.current = true;
      }
      onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in-0">
      <Card className="w-full max-w-4xl relative m-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full"
        >
          <X className="h-6 w-6" />
        </Button>
        <CardHeader>
          <CardTitle>{video.title}</CardTitle>
          <CardDescription>Watch the video and mark it as complete to earn EXP.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="aspect-video w-full bg-black rounded-lg overflow-hidden">
            <iframe
              src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
          <div className="space-y-2">
            <label htmlFor="progress" className="text-sm font-medium">
              Video Progress: {Math.round(progress)}%
            </label>
            <Progress value={progress} id="progress" />
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
             <div className="flex items-center gap-2 text-lg font-bold text-yellow-500 bg-yellow-400/10 px-4 py-2 rounded-md">
              <Star className="h-5 w-5 fill-current" />
              <span>{video.expReward} EXP Reward</span>
            </div>
            <Button
              onClick={handleCompleteClick}
              disabled={!canComplete}
              size="lg"
            >
              Mark as Complete
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
