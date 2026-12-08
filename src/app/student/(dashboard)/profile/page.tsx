
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, User, Mail, Cake, Phone, Users, UserSquare, Star, LogOut, BadgeCheck } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";

const InfoField = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
    <div className="space-y-1">
        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            {icon} {label}
        </div>
        <div className="p-3 rounded-md bg-muted/50 text-sm font-semibold border">
            {value}
        </div>
    </div>
);


export default function StudentProfilePage() {
  const student = {
    name: 'Alex Doe',
    level: 5,
    points: 1200,
    email: 'alex.doe@example.com',
    id: 'CS2021034',
    gender: 'Male',
    dob: 'January 15, 2002',
    phone: '+1 (555) 123-4567',
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-muted/40 p-4 sm:p-8">
        <div className="w-full max-w-4xl space-y-6">
            <PageHeader title="Profile" description="Manage your personal information and account settings." />

            <Card className="w-full">
                <CardContent className="p-0">
                    <div className="bg-primary/90 text-primary-foreground p-6 rounded-t-lg flex items-center gap-6">
                        <Avatar className="w-20 h-20 border-4 border-primary-foreground/50">
                            <AvatarImage src="https://picsum.photos/seed/user-avatar/100" alt={student.name} data-ai-hint="student person" />
                            <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="text-2xl font-bold">{student.name}</h2>
                            <p className="text-primary-foreground/80">Student - Level {student.level}</p>
                            <div className="flex items-center gap-2 mt-1 font-bold">
                                <Star className="h-5 w-5 text-yellow-300 fill-yellow-300" />
                                <span>{student.points} Points</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 space-y-8">
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InfoField icon={<User />} label="Full Name" value={student.name} />
                                <InfoField icon={<Users />} label="Gender" value={student.gender} />
                                <InfoField icon={<Mail />} label="Email Address" value={student.email} />
                                <InfoField icon={<UserSquare />} label="User Type" value="Student" />
                                <InfoField icon={<Cake />} label="Date of Birth" value={student.dob} />
                                <InfoField icon={<Phone />} label="Mobile Number" value={student.phone} />
                                <InfoField icon={<BadgeCheck />} label="Student ID Number" value={student.id} />
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Account Actions</h3>
                            <div className="flex justify-center gap-4">
                                <Button variant="destructive"><LogOut /> Logout</Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

             <Button variant="outline" asChild className="w-full md:w-auto">
                <Link href="/student/dashboard">
                    <ArrowLeft className="mr-2" />
                    Back to Dashboard
                </Link>
            </Button>
        </div>
    </div>
  );
}
