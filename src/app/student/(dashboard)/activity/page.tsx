
'use client';
import { useState, useEffect, useRef } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, BookOpen, BrainCircuit, Code, Download, Mic, MonitorPlay, Presentation, Sparkles, Users, Database, Route, Star } from 'lucide-react';
import Link from 'next/link';
import jsPDF from 'jspdf';
import { notes } from '@/lib/notes';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { LevelBadge } from '@/components/student/LevelBadge';
import { Badge } from '@/components/ui/badge';

// Define types for better organization
type ActivityType = 'Curriculum' | 'Non-Curriculum';
type CurriculumSubActivity = 'coding' | 'English' | 'data structure' | 'data science';
type CodingLanguage = 'python' | 'c++' | 'java';
type NonCurriculumSubActivity = 'Public Speaking and Debate Forums' | 'interview preparation' | 'personality development' | 'soft skills';

interface YouTubeLink {
  'c++': string;
  java: string;
  'data structure': string;
  'data science': string;
  English: string;
  'Public Speaking and Debate Forums': string;
  'interview preparation': string;
  'personality development': string;
  'soft skills': string;
}

const youtubeLinks: YouTubeLink = {
  'c++': 'https://www.youtube.com/embed/yGB9jhsEsr8',
  java: 'https://www.youtube.com/embed/UmnCZ7-9yDY',
  'data structure': 'https://www.youtube.com/embed/vLqTf2b6G2I',
  'data science': 'https://www.youtube.com/embed/vLqTf2b6G2I',
  English: 'https://www.youtube.com/embed/cM1XW8HOV6w',
  'Public Speaking and Debate Forums': 'https://www.youtube.com/embed/vLqTf2b6G2I',
  'interview preparation': 'https://www.youtube.com/embed/vLqTf2b6G2I',
  'personality development': 'https://www.youtube.com/embed/vLqTf2b6G2I',
  'soft skills': 'https://www.youtube.com/embed/vLqTf2b6G2I',
};

const curriculumActivities: { name: CurriculumSubActivity, icon: React.ReactNode, description: string, color: string }[] = [
    { name: 'coding', icon: <Code />, description: "Learn to code in Python, C++, or Java.", color: "bg-blue-500/10 text-blue-500" },
    { name: 'English', icon: <BookOpen />, description: "Improve your language and communication skills.", color: "bg-green-500/10 text-green-500" },
    { name: 'data structure', icon: <BrainCircuit />, description: "Understand fundamental data organization.", color: "bg-purple-500/10 text-purple-500" },
    { name: 'data science', icon: <Sparkles />, description: "Explore the world of data analysis and insights.", color: "bg-yellow-500/10 text-yellow-500" },
];

const codingLanguages: {name: CodingLanguage, href?: string}[] = [
    { name: 'python', href: '/student/activity/python' }, 
    { name: 'c++', href: '/student/activity/cpp' }, 
    { name: 'java', href: '/student/activity/java' }
];

const nonCurriculumActivities: { name: NonCurriculumSubActivity, icon: React.ReactNode, description: string, color: string, href?: string }[] = [
    { name: 'Public Speaking and Debate Forums', icon: <Mic />, description: "Build confidence in public speaking.", color: "bg-red-500/10 text-red-500", href: '/student/activity/public-speaking' },
    { name: 'interview preparation', icon: <Presentation />, description: "Prepare for your dream job interview.", color: "bg-indigo-500/10 text-indigo-500", href: '/student/activity/interview-preparation' },
    { name: 'personality development', icon: <Users />, description: "Enhance your personal and social skills.", color: "bg-pink-500/10 text-pink-500" },
    { name: 'soft skills', icon: <MonitorPlay />, description: "Develop essential workplace soft skills.", color: "bg-orange-500/10 text-orange-500" },
];

// YouTube Player Component
const YouTubePlayer = ({ videoId }: { videoId: string }) => {
  return (
    <div className="aspect-w-16 aspect-h-9">
      <iframe
        src={videoId}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full aspect-video rounded-lg"
      ></iframe>
    </div>
  );
};

// Main Activity Component
const Activity = () => {
  const [activityType, setActivityType] = useState<ActivityType | null>(null);
  const [subActivity, setSubActivity] = useState<CurriculumSubActivity | NonCurriculumSubActivity | null>(null);
  const [codingLanguage, setCodingLanguage] = useState<CodingLanguage | null>(null);
  const [youtubeLink, setYoutubeLink] = useState<string | null>(null);

  // Default EXP and level values. In a real app, this would be fetched.
  const [userExp, setUserExp] = useState(0); 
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

  const handleActivityTypeSelect = (type: ActivityType) => {
    setActivityType(type);
    setSubActivity(null);
    setCodingLanguage(null);
    setYoutubeLink(null);
  };

  const handleSubActivitySelect = (activity: CurriculumSubActivity | NonCurriculumSubActivity) => {
    setSubActivity(activity);
    if (activity !== 'coding') {
      const nonCurriculumActivity = nonCurriculumActivities.find(a => a.name === activity);
      if (nonCurriculumActivity && nonCurriculumActivity.href) {
        // This is handled by the Link component, so we do nothing here.
      } else {
         // @ts-ignore
        setYoutubeLink(youtubeLinks[activity]);
      }
    }
  };

  const handleCodingLanguageSelect = (language: CodingLanguage) => {
    setCodingLanguage(language);
    // @ts-ignore
    setYoutubeLink(youtubeLinks[language]);
  };

  const resetSelection = () => {
    setActivityType(null);
    setSubActivity(null);
    setCodingLanguage(null);
    setYoutubeLink(null);
  };

  const downloadNotesAsPdf = () => {
    try {
      const doc = new jsPDF();
      let note = '';
      let title = '';

      if (activityType === 'Curriculum') {
          if (subActivity === 'coding' && codingLanguage) {
               if (codingLanguage === 'java') {
                   note = notes.curriculum.coding.java;
                   title = 'Java Notes';
               }
          } else if (subActivity && subActivity !== 'coding') {
              note = notes.curriculum[subActivity as Exclude<CurriculumSubActivity, 'coding'>];
              title = `${subActivity.charAt(0).toUpperCase() + subActivity.slice(1)} Notes`;
          }
      } else if (activityType === 'Non-Curriculum' && subActivity) {
          note = notes['non-curriculum'][subActivity as NonCurriculumSubActivity];
          title = `${subActivity.charAt(0).toUpperCase() + subActivity.slice(1)} Notes`;
      }

      if (!title || !note) {
          console.error('Notes not found for selected activity:', { activityType, subActivity, codingLanguage });
          return;
      }

      doc.setFontSize(18);
      doc.text(title, 14, 22);
      doc.setFontSize(11);
      const lines = doc.splitTextToSize(note.trim(), 180);
      let y = 35;
      const pageHeight = doc.internal.pageSize.height;

      for (let i = 0; i < lines.length; i++) {
          if (y > pageHeight - 20) {
              doc.addPage();
              y = 20;
          }
          doc.text(lines[i], 14, y);
          y += 7;
      }
      doc.save(`${title.replace(/ /g, '_')}.pdf`);
    } catch (error) {
      console.error('Failed to generate notes PDF:', error);
    }
  };

  const expForCurrentLevel = (level - 1) * 200;
  const currentLevelExp = userExp - expForCurrentLevel;
  const progressPercentage = (currentLevelExp / 200) * 100;
  const expForNextLevel = level * 200;

  if (youtubeLink) {
    const isCppCoding = activityType === 'Curriculum' && subActivity === 'coding' && codingLanguage === 'c++';

    return (
      <Card>
        <CardHeader>
          <CardTitle>Learn and Grow</CardTitle>
        </CardHeader>
        <CardContent>
          <YouTubePlayer videoId={youtubeLink} />
          <div className="flex space-x-4 mt-4">
            <Button onClick={resetSelection}>
              <ArrowLeft className="mr-2" /> Back to Activities
            </Button>
            {isCppCoding ? (
               <a
                 href={notes.curriculum.coding['c++']}
                 target="_blank"
                 rel="noopener noreferrer"
                 className={cn(buttonVariants({ variant: "default" }))}
               >
                 <Download className="mr-2" /> Download Notes
               </a>
            ) : (
                <Button onClick={downloadNotesAsPdf}>
                    <Download className="mr-2" /> Download Notes
                </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Choose Your Activity</CardTitle>
                <CardDescription>Select an activity to start your learning journey.</CardDescription>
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
      </CardHeader>
      <CardContent className="space-y-4">
        {!activityType ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className="cursor-pointer rounded-lg border bg-card text-card-foreground shadow-sm p-6 hover:shadow-md transition-shadow bg-gradient-to-br from-primary/10 to-secondary/10"
              onClick={() => handleActivityTypeSelect('Curriculum')}
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 p-3 rounded-full bg-primary/20 text-primary">
                  <BookOpen className="h-8 w-8" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-lg font-semibold leading-none">Curriculum Activity</p>
                  <p className="text-sm text-muted-foreground">Activities related to your main course of study.</p>
                </div>
              </div>
            </div>
            <div
              className="cursor-pointer rounded-lg border bg-card text-card-foreground shadow-sm p-6 hover:shadow-md transition-shadow bg-gradient-to-br from-purple-500/10 to-blue-500/10"
              onClick={() => handleActivityTypeSelect('Non-Curriculum')}
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 p-3 rounded-full bg-purple-500/20 text-purple-500">
                  <Sparkles className="h-8 w-8" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-lg font-semibold leading-none">Non-Curriculum Activity</p>
                  <p className="text-sm text-muted-foreground">Activities for personal and professional development.</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <Button onClick={resetSelection} variant="outline" className="mb-4">
              <ArrowLeft className="mr-2" /> Back
            </Button>
            <h2 className="text-xl font-semibold mb-2">{activityType} Activities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activityType === 'Curriculum' &&
                !subActivity &&
                curriculumActivities.map((activity) => (
                    <Card key={activity.name} className="cursor-pointer hover:shadow-lg transition-shadow text-center" onClick={() => handleSubActivitySelect(activity.name)}>
                        <CardHeader>
                           <div className={cn("mx-auto flex h-12 w-12 items-center justify-center rounded-full", activity.color)}>
                            {activity.icon}
                           </div>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="capitalize text-base">{activity.name}</CardTitle>
                             <CardDescription className="text-xs">{activity.description}</CardDescription>
                        </CardContent>
                    </Card>
                ))}
              {activityType === 'Curriculum' && subActivity === 'coding' && !codingLanguage &&
                codingLanguages.map((lang) => {
                    const cardContent = (
                        <Card className="cursor-pointer hover:shadow-lg transition-shadow text-center h-full">
                            <CardHeader>
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                                    <Code />
                            </div>
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="capitalize text-base">{lang.name}</CardTitle>
                            </CardContent>
                        </Card>
                    );
                    return lang.href ? (
                        <Link key={lang.name} href={lang.href}>
                            {cardContent}
                        </Link>
                    ) : (
                        <div key={lang.name} onClick={() => handleCodingLanguageSelect(lang.name)}>
                            {cardContent}
                        </div>
                    );
                })}
              {activityType === 'Non-Curriculum' &&
                !subActivity &&
                nonCurriculumActivities.map((activity) => {
                    const cardContent = (
                        <Card className="cursor-pointer hover:shadow-lg transition-shadow text-center">
                            <CardHeader>
                                <div className={cn("mx-auto flex h-12 w-12 items-center justify-center rounded-full", activity.color)}>
                                {activity.icon}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="capitalize text-base">{activity.name}</CardTitle>
                                <CardDescription className="text-xs">{activity.description}</CardDescription>
                            </CardContent>
                        </Card>
                    );
                    return activity.href ? (
                        <Link key={activity.name} href={activity.href}>
                            {cardContent}
                        </Link>
                    ) : (
                        <div key={activity.name} onClick={() => handleSubActivitySelect(activity.name)}>
                            {cardContent}
                        </div>
                    );
                })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default function ActivityPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        <Activity />
        <Button variant="outline" asChild className="mt-4 w-full md:w-auto">
          <Link href="/student/dashboard">
            <ArrowLeft className="mr-2" />
            Back to Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
