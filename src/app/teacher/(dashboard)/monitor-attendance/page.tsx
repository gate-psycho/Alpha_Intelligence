
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { UserCheck, UserX, Clock, Users, Filter, Download, BookOpen, GraduationCap } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const stats = [
  { label: "Present", value: "32", icon: UserCheck, color: "text-green-500" },
  { label: "Absent", value: "3", icon: UserX, color: "text-red-500" },
  { label: "Late", value: "1", icon: Clock, color: "text-yellow-500" },
  { label: "Total", value: "36", icon: Users, color: "text-primary" },
];

const attendanceRecords = [
    { name: "Alex Johnson", id: "S01", time: "09:01 AM", status: "Present", faceMatch: "98%" },
    { name: "Maria Garcia", id: "S02", time: "09:03 AM", status: "Present", faceMatch: "99%" },
    { name: "James Smith", id: "S03", time: "09:06 AM", status: "Late", faceMatch: "97%" },
    { name: "Emily White", id: "S04", time: "N/A", status: "Absent", faceMatch: "-" },
];

const getStatusBadgeVariant = (status: string) => {
    switch (status) {
        case 'Present':
            return 'secondary';
        case 'Absent':
            return 'destructive';
        case 'Late':
            return 'default';
        default:
            return 'outline';
    }
}


export default function MonitorAttendancePage() {
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const isDataVisible = department && semester;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold">Monitor Attendance</h1>
        <p className="text-muted-foreground">Live attendance tracking for your active session.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Session Filter</CardTitle>
          <CardDescription>Please select a department and semester to view attendance.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Department
                </label>
                <Select onValueChange={setDepartment} value={department}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select department..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="cs">Computer Science</SelectItem>
                        <SelectItem value="ee">Electrical Engineering</SelectItem>
                        <SelectItem value="me">Mechanical Engineering</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    Semester
                </label>
                 <Select onValueChange={setSemester} value={semester}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select semester..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Semester 1</SelectItem>
                        <SelectItem value="2">Semester 2</SelectItem>
                        <SelectItem value="3">Semester 3</SelectItem>
                        <SelectItem value="4">Semester 4</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </CardContent>
      </Card>
      
      {isDataVisible && (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                <Card key={stat.label}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                    <stat.icon className={cn(`h-5 w-5`, stat.color)} />
                    </CardHeader>
                    <CardContent>
                    <div className="text-4xl font-bold">{stat.value}</div>
                    </CardContent>
                </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                <CardTitle>Attendance Log</CardTitle>
                <p className="text-sm text-muted-foreground">Detailed attendance records for the current session.</p>
                </CardHeader>
                <CardContent>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search by student name..." className="max-w-xs" />
                    <Select>
                        <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="All Statuses" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="present">Present</SelectItem>
                        <SelectItem value="absent">Absent</SelectItem>
                        <SelectItem value="late">Late</SelectItem>
                        </SelectContent>
                    </Select>
                    </div>
                    <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export as CSV
                    </Button>
                </div>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Student ID</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Face Match</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                        {attendanceRecords.map((record) => (
                            <TableRow key={record.id}>
                                <TableCell className="font-medium">{record.name}</TableCell>
                                <TableCell>{record.id}</TableCell>
                                <TableCell>{record.time}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusBadgeVariant(record.status)}>
                                        {record.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{record.faceMatch}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
