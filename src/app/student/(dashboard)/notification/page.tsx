
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bell, AlertTriangle, Info, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const notifications = [
  {
    type: 'info',
    title: 'Upcoming: Mid-term Exams',
    description: 'Your mid-term exams are scheduled to start next week. Please check the updated schedule.',
    time: '2 hours ago',
  },
  {
    type: 'warning',
    title: 'Assignment Due: Physics',
    description: 'Your physics assignment is due tomorrow. Please submit it on time to avoid penalties.',
    time: '1 day ago',
  },
  {
    type: 'default',
    title: 'Library Books Overdue',
    description: 'You have 2 books overdue. Please return them to the library as soon as possible.',
    time: '3 days ago',
  },
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'warning':
      return <AlertTriangle className="h-4 w-4" />;
    case 'info':
      return <Info className="h-4 w-4" />;
    default:
      return <Bell className="h-4 w-4" />;
  }
};

const getNotificationVariant = (type: string): "default" | "destructive" | null | undefined => {
    switch (type) {
      case 'warning':
        return "destructive";
      default:
        return "default";
    }
  };

export default function NotificationPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4 sm:p-8">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-3xl">
            <Bell />
            Notifications
          </CardTitle>
          <CardDescription>Here are your recent notifications and alerts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notifications.map((notification, index) => (
            <Alert key={index} variant={getNotificationVariant(notification.type)}>
              {getNotificationIcon(notification.type)}
              <AlertTitle className="flex justify-between">
                {notification.title}
                <span className="text-xs text-muted-foreground font-normal">{notification.time}</span>
              </AlertTitle>
              <AlertDescription>{notification.description}</AlertDescription>
            </Alert>
          ))}
            <Button variant="outline" asChild className="w-full md:w-auto">
                <Link href="/student/dashboard">
                    <ArrowLeft className="mr-2" />
                    Back to Dashboard
                </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
