
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { QrCode, Clock, Users, TimerOff } from 'lucide-react';
import type { Class, Session } from '@/lib/types';

const mockClasses: Class[] = [
  { id: 'CLS-001', name: 'Advanced Mathematics', studentCount: 35, schedule: '10:45 - 12:15', code: 'MATH-301' },
  { id: 'CLS-002', name: 'Introduction to AI', studentCount: 28, schedule: '13:30 - 15:00', code: 'CS-450' },
  { id: 'CLS-003', name: 'Data Structures', studentCount: 42, schedule: '09:00 - 10:30', code: 'CS-201' },
];

const mockSessions: Session[] = [
    { id: 'SES-987321', class: 'Advanced Mathematics', time: '10:45 AM', students: 32, status: 'completed' },
    { id: 'SES-123654', class: 'Introduction to AI', time: '01:30 PM', students: 25, status: 'completed' },
]

const studentNames = ["Alex Johnson", "Maria Garcia", "James Smith", "Emily White", "John Doe", "Jane Smith", "Mike Johnson"];

interface LiveStudent {
    name: string;
    enrollmentNo: string;
    passkey: string;
    time: string;
}

export default function GenerateQRPage() {
  const [selectedClass, setSelectedClass] = useState<string | undefined>(undefined);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [liveStudents, setLiveStudents] = useState<LiveStudent[]>([]);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const generatePasskey = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  };

  useEffect(() => {
    let studentInterval: NodeJS.Timeout;
    if (isSessionActive) {
      studentInterval = setInterval(() => {
        setLiveStudents(prevStudents => {
          if (prevStudents.length < studentNames.length) {
            const newStudentName = studentNames[prevStudents.length];
            const newStudent: LiveStudent = {
              name: newStudentName,
              enrollmentNo: `ENR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
              passkey: generatePasskey(),
              time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
            };
            return [...prevStudents, newStudent];
          }
          clearInterval(studentInterval);
          return prevStudents;
        });
      }, 3000); // Add a new student every 3 seconds
    }
    return () => clearInterval(studentInterval);
  }, [isSessionActive]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setQrCodeUrl(null);
      setCountdown(null);
      setIsSessionActive(false); // End session when QR expires
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const handleGenerateQR = () => {
    try {
      if (!selectedClass) return;
      const classDetails = mockClasses.find(c => c.id === selectedClass);
      if (!classDetails) {
        console.error('Selected class details not found for ID:', selectedClass);
        return;
      }

      setLiveStudents([]);
      setIsSessionActive(true);
      setCountdown(60);

      const sessionId = `SES-${Date.now().toString().slice(-6)}`;
      const sessionTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      const qrData = JSON.stringify({ sessionId, classId: selectedClass, className: classDetails.name, time: sessionTime });
      setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData)}`);
    } catch (error) {
      console.error('Failed to generate QR code:', error);
    }
  };
  
  const selectedClassDetails = selectedClass ? mockClasses.find(c => c.id === selectedClass) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Generate QR Code</h1>
        <p className="text-muted-foreground">Create a unique QR code for your class session to take attendance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create Session</CardTitle>
              <CardDescription>Select a class to start a new attendance session.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select onValueChange={setSelectedClass} value={selectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a class..." />
                </SelectTrigger>
                <SelectContent>
                  {mockClasses.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={handleGenerateQR} disabled={!selectedClass || countdown !== null} className="w-full">
                <QrCode className="mr-2 h-4 w-4" /> 
                {countdown !== null ? `Session Active` : `Generate QR Code`}
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-2">
            <Card className="min-h-full">
                 <CardHeader>
                    <CardTitle>Live QR Code</CardTitle>
                    <CardDescription>Students can scan this to mark their attendance.</CardDescription>
                 </CardHeader>
                <CardContent className="flex flex-col items-center justify-center h-full pt-0 gap-6">
                    {qrCodeUrl ? (
                        <div className="flex flex-col items-center gap-2">
                            <Image src={qrCodeUrl} alt="Generated QR Code" width={250} height={250} data-ai-hint="QR code"/>
                             {countdown !== null && (
                                <p className="text-sm text-red-500 font-medium">QR expires in {countdown} seconds.</p>
                            )}
                        </div>
                    ) : (
                        <div className="w-[250px] h-[250px] bg-secondary rounded-lg flex flex-col items-center justify-center border-2 border-dashed">
                           { countdown === 0 || countdown === null ? <TimerOff className="w-16 h-16 text-muted-foreground" /> : <QrCode className="w-16 h-16 text-muted-foreground" />}
                           <p className="mt-4 text-sm text-muted-foreground text-center px-4">
                            {countdown === 0 ? "Session QR code has expired." :
                             mockClasses.length > 0 ? 'QR code will appear here' : 'Create a class to generate a QR code.'}
                           </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
      
      {isSessionActive && (
          <div className="animate-in fade-in duration-500">
            <div className="flex items-center gap-2 mb-2">
                <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <h3 className="text-lg font-semibold">Live Preview ({liveStudents.length} / {selectedClassDetails?.studentCount})</h3>
            </div>
            {liveStudents.length > 0 ? (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Enrollment No.</TableHead>
                        <TableHead>Passkey</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {liveStudents.map((student, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{student.name}</TableCell>
                            <TableCell className="font-mono text-xs">{student.enrollmentNo}</TableCell>
                            <TableCell className="font-mono text-xs">
                                 {countdown !== null && countdown <= 20 ? student.passkey : '******'}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            ) : (
            <div className="text-center text-muted-foreground p-4 border rounded-lg">Waiting for students to scan...</div>
            )}
        </div>
      )}


       <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Session ID</TableHead>
                <TableHead><Clock className="inline mr-1 h-4 w-4" /> Class</TableHead>
                <TableHead><Users className="inline mr-1 h-4 w-4" /> Time</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell><Badge variant="secondary">{session.id}</Badge></TableCell>
                  <TableCell className="font-medium">{session.class}</TableCell>
                  <TableCell>{session.time}</TableCell>
                  <TableCell>{session.students}</TableCell>
                  <TableCell>
                    <Badge variant={session.status === 'completed' ? 'default' : 'outline'}
                    className={session.status === 'completed' ? 'bg-green-600 hover:bg-green-700' : ''}
                    >{session.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
              {mockSessions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">No recent sessions.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
