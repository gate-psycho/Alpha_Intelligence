
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, GraduationCap, ArrowLeft, BarChart2, LineChart } from "lucide-react";
import Link from 'next/link';
import { ReportChart } from '../ReportChart';
import { ReportBarChart } from '../ReportBarChart';

export default function ClassReportPage() {
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const isDataVisible = department && semester;
  
  const departmentMap: {[key: string]: string} = {
    cs: "Computer Science",
    ee: "Electrical Engineering",
    me: "Mechanical Engineering"
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold">Class Reports</h1>
        <p className="text-muted-foreground">Create and view detailed reports on attendance and activity.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Report Filters</CardTitle>
          <CardDescription>Please select a department and semester to generate a report.</CardDescription>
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
           <Card>
                <CardHeader>
                    <CardTitle>Report for {departmentMap[department]} - Semester {semester}</CardTitle>
                    <CardDescription>
                        A detailed analysis of student attendance and activity trends over the last 6 weeks.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                             <h3 className="font-semibold flex items-center gap-2 mb-2"><LineChart className="h-5 w-5 text-primary" /> Trend Analysis</h3>
                             <p className="text-sm text-muted-foreground mb-4">Line graph showing weekly changes in attendance and activity.</p>
                             <div className="p-4 border rounded-lg">
                                <ReportChart />
                            </div>
                        </div>
                         <div>
                             <h3 className="font-semibold flex items-center gap-2 mb-2"><BarChart2 className="h-5 w-5 text-primary" /> Weekly Totals</h3>
                             <p className="text-sm text-muted-foreground mb-4">Bar graph comparing total attendance vs. activity volume.</p>
                             <div className="p-4 border rounded-lg">
                                <ReportBarChart />
                            </div>
                        </div>
                    </div>
                     <div className="text-muted-foreground bg-secondary/50 p-4 rounded-lg">
                        <p className="font-semibold mb-2 text-foreground">Summary & Observations:</p>
                        <p className="text-sm">The report for the {departmentMap[department]} department, semester {semester}, shows a consistently high attendance rate, averaging around 95%. This indicates a strong commitment from students to attend classes. Student activity, which represents engagement with course materials and assignments, began at a solid 78% and saw a steady increase over the 6-week period, peaking at 95%. This positive trend suggests that the teaching methods and course content are effectively capturing student interest and fostering active participation.</p>
                     </div>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-12 pt-8 mt-8 border-t">
                    <div className="grid grid-cols-2 gap-32 w-full text-sm">
                         <div>
                            <div className="w-48 h-12 border-b"></div>
                            <p className="font-semibold mt-2">Teacher's Signature</p>
                            <p className="text-muted-foreground">Class In-charge</p>
                        </div>
                        <div>
                            <div className="w-48 h-12 border-b"></div>
                            <p className="font-semibold mt-2">Principal's Signature</p>
                            <p className="text-muted-foreground">Head of Institution</p>
                        </div>
                    </div>
                </CardFooter>
           </Card>
        </div>
      )}
       <Button asChild variant="outline">
        <Link href="/administrator/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>
    </div>
  );
}
