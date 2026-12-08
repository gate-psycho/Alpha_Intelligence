
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VideoCard } from '@/components/student/VideoCard';
import { PlayerModal } from '@/components/student/PlayerModal';
import type { Video } from '@/lib/types';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { LevelBadge } from '@/components/student/LevelBadge';

const mockPlaylist: Video[] = [
    {
        "id": "1",
        "title": "Introduction to Public Speaking",
        "videoId": "Cry_rcxSiCc",
        "duration": "45:22",
        "expReward": 100,
        "unlocked": true,
        "completed": false
      },
      {
        "id": "2",
        "title": "Overcoming Stage Fright",
        "videoId": "RB3MJt3dfrg",
        "duration": "38:15",
        "expReward": 100,
        "unlocked": false,
        "completed": false
      },
      {
        "id": "3",
        "title": "Structuring Your Speech",
        "videoId": "92-hbzlnr1I",
        "duration": "42:30",
        "expReward": 100,
        "unlocked": false,
        "completed": false
      },
      {
        "id": "4",
        "title": "The Art of Persuasion",
        "videoId": "dXUoWLi-t2E",
        "duration": "35:45",
        "expReward": 100,
        "unlocked": false,
        "completed": false
      },
      {
        "id": "5",
        "title": "Debate Fundamentals",
        "videoId": "AQASpzbgQoU",
        "duration": "50:10",
        "expReward": 150,
        "unlocked": false,
        "completed": false
      },
      {
        "id": "6",
        "title": "Argumentation Techniques",
        "videoId": "UrH_3W70CUs",
        "duration": "40:25",
        "expReward": 150,
        "unlocked": false,
        "completed": false
      },
      {
        "id": "7",
        "title": "Handling Q&A Sessions",
        "videoId": "LesGw274Kjo",
        "duration": "33:50",
        "expReward": 150,
        "unlocked": false,
        "completed": false
      },
      {
        "id": "8",
        "title": "Advanced Public Speaking Strategies",
        "videoId": "f_Ailzlecb4",
        "duration": "48:15",
        "expReward": 200,
        "unlocked": false,
        "completed": false
      }
];


export default function PublicSpeakingLearningPage() {
  const [videos, setVideos] = useState<Video[]>(mockPlaylist);
  const [userExp, setUserExp] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [justLeveledUp, setJustLeveledUp] = useState(false);

  const prevLevelRef = useRef(Math.floor(userExp / 200) + 1);
  const level = Math.floor(userExp / 200) + 1;
  
  useEffect(() => {
    const currentLevel = Math.floor(userExp / 200) + 1;
    if (currentLevel > prevLevelRef.current) {
        setJustLeveledUp(true);
        const timer = setTimeout(() => {
            setJustLeveledUp(false);
        }, 3000);
        prevLevelRef.current = currentLevel;
        return () => clearTimeout(timer);
    }
  }, [userExp]);


  const handleVideoClick = (video: Video) => {
    if (video.unlocked && !video.completed) {
      setSelectedVideo(video);
    }
  };

  const handleCompleteVideo = (videoId: string, expReward: number) => {
    setVideos(currentVideos => {
        const videoIndex = currentVideos.findIndex((v) => v.id === videoId);
        if (videoIndex === -1) {
            console.error('Completed video not found in playlist:', videoId);
            return currentVideos;
        }

        const updatedVideos = [...currentVideos];
        updatedVideos[videoIndex] = { ...updatedVideos[videoIndex], completed: true };

        if (videoIndex + 1 < updatedVideos.length) {
            updatedVideos[videoIndex + 1] = { ...updatedVideos[videoIndex + 1], unlocked: true };
        }
        
        setUserExp((prevExp) => prevExp + expReward);
        return updatedVideos;
    });
    
    setSelectedVideo(null);
  };
  
  const expForCurrentLevel = (level - 1) * 200;
  const currentLevelExp = userExp - expForCurrentLevel;
  const progressPercentage = (currentLevelExp / 200) * 100;
  const expForNextLevel = level * 200;

  return (
    <>
      <div className="min-h-screen bg-muted/40 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h1 className="text-3xl font-bold font-headline">Public Speaking & Debate</h1>
              <p className="text-muted-foreground">Complete videos to unlock new content and earn EXP.</p>
            </div>
            <div className="w-full sm:w-80 space-y-2">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                         <LevelBadge level={level} />
                         {justLeveledUp && (
                            <Badge className="animate-in fade-in zoom-in">Level Up!</Badge>
                        )}
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500 font-bold">
                        <Star className="h-5 w-5" />
                        <span>{userExp} EXP</span>
                    </div>
                </div>
                <Progress value={progressPercentage} />
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{expForCurrentLevel} EXP</span>
                    <span>{expForNextLevel} EXP</span>
                </div>
            </div>
          </div>
          
           <Button variant="outline" asChild className="mb-6">
            <Link href="/student/activity">
              <ArrowLeft className="mr-2" />
              Back to Activities
            </Link>
          </Button>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onClick={() => handleVideoClick(video)}
              />
            ))}
          </div>
        </div>
      </div>
      {selectedVideo && (
        <PlayerModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          onComplete={handleCompleteVideo}
        />
      )}
    </>
  );
}
