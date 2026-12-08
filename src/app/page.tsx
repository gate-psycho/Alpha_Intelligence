import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { GraduationCap, Briefcase, Shield } from 'lucide-react';

const roles = [
  {
    name: 'Student',
    description: 'Access your courses, track your progress, and submit assignments.',
    href: '/student',
    icon: <GraduationCap className="h-12 w-12 text-primary" />,
  },
  {
    name: 'Teacher',
    description: 'Manage your classes, create assignments, and communicate with students.',
    href: '/teacher',
    icon: <Briefcase className="h-12 w-12 text-primary" />,
  },
  {
    name: 'Administrator',
    description: 'Manage user access, system settings, and overall application health.',
    href: '/administrator',
    icon: <Shield className="h-12 w-12 text-primary" />,
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-8">
      <div className="flex flex-col items-center justify-center space-y-24 py-16">
        <div className="text-center">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            <GraduationCap className="mr-2 h-4 w-4" />
            Smart Curriculum And Attendance Platform
          </div>
          <h1 className="mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-7xl font-headline">
            Modern Learning Management System
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground">
            Experience seamless education management with our colorful, intuitive dashboard designed for students, teachers, and administrators.
          </p>
        </div>
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            Choose Your Role
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Select your profile to access your personalized dashboard.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <Link href={role.href} key={role.name} className="block group">
              <Card className="h-full w-full max-w-sm transform-gpu overflow-hidden bg-card/60 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:bg-card/80">
                <CardHeader className="items-center p-8 pb-4">
                  {role.icon}
                </CardHeader>
                <CardContent className="text-center p-8 pt-4">
                  <CardTitle className="mb-2 text-2xl font-bold font-headline">{role.name}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
