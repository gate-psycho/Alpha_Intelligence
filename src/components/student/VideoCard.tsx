
'use client';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lock, Play, CheckCircle, Star } from 'lucide-react';
import type { Video } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface VideoCardProps {
  video: Video;
  onClick: () => void;
}

export function VideoCard({ video, onClick }: VideoCardProps) {
  const isDisabled = !video.unlocked || video.completed;

  const getStatusIcon = () => {
    if (video.completed) {
      return <CheckCircle className="h-8 w-8 text-green-500" />;
    }
    if (!video.unlocked) {
      return <Lock className="h-8 w-8 text-muted-foreground" />;
    }
    return <Play className="h-8 w-8 text-primary group-hover:text-white transition-colors" />;
  };

  return (
    <Card
      className={cn(
        'group overflow-hidden transition-all duration-300 transform-gpu',
        video.unlocked && !video.completed
          ? 'cursor-pointer hover:shadow-2xl hover:scale-105 hover:bg-primary/5'
          : 'bg-muted/60',
        video.completed && 'border-green-500/50'
      )}
      onClick={isDisabled ? undefined : onClick}
    >
      <CardHeader className="p-0 relative">
        <div className="aspect-video relative">
            <Image 
                src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`} 
                alt={video.title} 
                fill
                className="object-cover"
                data-ai-hint="youtube video thumbnail"
            />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            {getStatusIcon()}
          </div>
          {video.completed && (
            <Badge className="absolute top-2 left-2 bg-green-600 text-white">Completed</Badge>
          )}
           {!video.unlocked && (
            <Badge variant="secondary" className="absolute top-2 left-2">Locked</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="font-semibold line-clamp-2 h-[40px]">{video.title}</h3>
      </CardContent>
      <CardFooter className="flex justify-between p-4 pt-0 text-sm text-muted-foreground">
        <span>{video.duration}</span>
        <div className="flex items-center gap-1 font-bold text-yellow-500">
          <Star className="h-4 w-4 fill-current" />
          <span>{video.expReward} EXP</span>
        </div>
      </CardFooter>
    </Card>
  );
}

    