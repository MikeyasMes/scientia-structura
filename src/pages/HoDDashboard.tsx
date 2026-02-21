import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { BookOpen, ClipboardCheck, Users, FileText, Plus, Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../components/ui/table';

const HoDDashboard: React.FC = () => {
  const stats = [
    { title: 'Courses Offered', count: '45', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Staff on Leave', count: '4', icon: ClipboardCheck, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'Active Staff', count: '28', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Pending Reports', count: '2', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const courses = [
    { code: 'COSC 201', title: 'Data Structures', credit: 4, staff: 'Dr. John Doe', semester: 1 },
    { code: 'COSC 311', title: 'Operating Systems', credit: 3, staff: 'Prof. Jane Smith', semester: 2 },
    { code: 'COSC 422', title: 'Artificial Intelligence', credit: 3, staff: 'Dr. Alan Turing', semester: 1 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">HoD Dashboard</h1>
          <p className="text-gray-500">Department of Computer Science</p>
        </div>
        <div className="flex gap-4">
          <Button className="bg-blue-600 gap-2">
            <Plus size={18} /> New Course Offering
          </Button>
          <Button variant="outline" className="gap-2">
            <FileText size={18} /> Generate Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <h3 className="text-3xl font-bold mt-1">{stat.count}</h3>
                </div>
                <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl">Course Management</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <Input className="pl-9 w-48 h-9 text-xs" placeholder="Search course..." />
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Assigned Staff</TableHead>
                  <TableHead>Semester</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.code}>
                    <TableCell className="font-medium">{course.code}</TableCell>
                    <TableCell>{course.title}</TableCell>
                    <TableCell>{course.credit}</TableCell>
                    <TableCell>{course.staff}</TableCell>
                    <TableCell>{course.semester}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Leave Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Dr. Alan Turing', type: 'Sabbatical', status: 'Pending' },
                { name: 'Dr. Grace Hopper', type: 'Study', status: 'Approved' },
              ].map((leave, i) => (
                <div key={i} className="flex flex-col gap-2 p-4 border rounded-lg">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold">{leave.name}</p>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                      leave.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {leave.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{leave.type} Leave</p>
                  <Button size="sm" variant="outline" className="w-full mt-2 h-8 text-xs">View Details</Button>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-blue-600 text-sm">View All Requests</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HoDDashboard;