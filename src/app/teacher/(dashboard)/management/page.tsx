
'use client';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MoreHorizontal, User, Users, Settings, MessageSquare, Download, PlusCircle, Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import Image from "next/image";
import type { Class } from "@/lib/types";

const students = [
  { id: 'S001', name: 'Alice Johnson', attendance: '98%', participation: 'High', email: 'alice@example.com', image: 'https://picsum.photos/32/32' },
  { id: 'S002', name: 'Bob Williams', attendance: '92%', participation: 'Medium', email: 'bob@example.com', image: 'https://picsum.photos/32/32' },
  { id: 'S003', name: 'Charlie Brown', attendance: '100%', participation: 'High', email: 'charlie@example.com', image: 'https://picsum.photos/32/32' },
  { id: 'S004', name: 'Diana Miller', attendance: '85%', participation: 'Low', email: 'diana@example.com', image: 'https://picsum.photos/32/32' },
  { id: 'S005', name: 'Ethan Davis', attendance: '95%', participation: 'Medium', email: 'ethan@example.com', image: 'https://picsum.photos/32/32' },
];

const mockClasses: Class[] = [
  { id: 'CLS-001', name: 'Advanced Mathematics', studentCount: 35, schedule: '10:45 - 12:15', code: 'MATH-301' },
  { id: 'CLS-002', name: 'Introduction to AI', studentCount: 28, schedule: '13:30 - 15:00', code: 'CS-450' },
  { id: 'CLS-003', name: 'Data Structures', studentCount: 42, schedule: '09:00 - 10:30', code: 'CS-201' },
];

const getParticipationBadge = (level: string) => {
    switch (level) {
        case 'High': return 'default';
        case 'Medium': return 'secondary';
        case 'Low': return 'destructive';
        default: return 'outline';
    }
}

export default function ManagementPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHeader title="Class Management" description="Manage your classes, students, and settings." />
      <main className="flex-1 overflow-y-auto space-y-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Class Management</CardTitle>
                        <CardDescription>View and edit your classes.</CardDescription>
                    </div>
                    <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/> Add Class</Button>
                </CardHeader>
                <CardContent>
                    {mockClasses.length > 0 ? (
                      <ul className="space-y-3">
                          {mockClasses.map(cls => (
                              <li key={cls.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                                  <div>
                                      <p className="font-semibold">{cls.name} ({cls.code})</p>
                                      <p className="text-sm text-muted-foreground">{cls.studentCount} students</p>
                                  </div>
                                  <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                          <Button variant="ghost" size="icon" className="h-8 w-8">
                                              <MoreHorizontal className="h-4 w-4" />
                                          </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                          <DropdownMenuItem><Edit className="mr-2 h-4 w-4"/> Edit</DropdownMenuItem>
                                          <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4"/> Delete</DropdownMenuItem>
                                      </DropdownMenuContent>
                                  </DropdownMenu>
                              </li>
                          ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">You have not created any classes yet.</p>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Student Roster</CardTitle>
                        <CardDescription>List of all students in your classes.</CardDescription>
                    </div>
                    <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/> Add Student</Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {students.length > 0 ? students.slice(0, 4).map(student => (
                                <TableRow key={student.id}>
                                    <TableCell className="font-medium flex items-center gap-3">
                                        <Image src={student.image} alt={student.name} width={32} height={32} className="rounded-full" data-ai-hint="student profile" />
                                        {student.name}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{student.email}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">View Details</Button>
                                    </TableCell>
                                </TableRow>
                            )) : (
                              <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">No students enrolled in your classes.</TableCell>
                              </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        
        {/* Student List & Bulk Actions */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <CardTitle>Student List</CardTitle>
                    <CardDescription>Showing students for 'Introduction to AI'</CardDescription>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <Select defaultValue="CS101">
                        <SelectTrigger className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Select a class" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="CS101">Introduction to AI</SelectItem>
                            <SelectItem value="CS202">Data Structures</SelectItem>
                            <SelectItem value="CS303">Web Development</SelectItem>
                        </SelectContent>
                    </Select>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="w-full sm:w-auto">
                                <Users className="mr-2"/> Bulk Actions
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem><MessageSquare className="mr-2" /> Message Selected</DropdownMenuItem>
                            <DropdownMenuItem><Download className="mr-2" /> Export Data</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>Participation</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-mono text-xs whitespace-nowrap">{student.id}</TableCell>
                    <TableCell className="font-medium whitespace-nowrap">{student.name}</TableCell>
                    <TableCell className="whitespace-nowrap">{student.attendance}</TableCell>
                    <TableCell>
                      <Badge variant={getParticipationBadge(student.participation) as "default" | "secondary" | "destructive" | "outline" | null | undefined}>{student.participation}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem><User className="mr-2"/> View Profile</DropdownMenuItem>
                                <DropdownMenuItem><MessageSquare className="mr-2"/> Send Message</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Settings /> Class Settings</CardTitle>
                <CardDescription>Manage settings for 'Introduction to AI'</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                        <Label htmlFor="auto-reminders">Automated Reminders</Label>
                        <p className="text-xs text-muted-foreground">Send reminders for upcoming deadlines.</p>
                    </div>
                    <Switch id="auto-reminders" defaultChecked />
                </div>
                 <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                        <Label htmlFor="participation-tracking">Enable Participation Tracking</Label>
                        <p className="text-xs text-muted-foreground">Allow AI to track student engagement.</p>
                    </div>
                    <Switch id="participation-tracking" />
                </div>
            </CardContent>
            <CardFooter>
                <Button>Save Settings</Button>
            </CardFooter>
        </Card>

      </main>
    </div>
  );
}
