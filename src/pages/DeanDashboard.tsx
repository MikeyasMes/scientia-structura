import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Users, ClipboardCheck, GraduationCap, Building2, CheckCircle, XCircle, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../components/ui/table';

const DeanDashboard: React.FC = () => {
  const stats = [
    { title: 'Total Staff', count: '148', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Pending Approvals', count: '12', icon: ClipboardCheck, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'Programs', count: '24', icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Departments', count: '12', icon: Building2, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  const pendingLeaves = [
    { id: 1, name: 'Dr. John Smith', dept: 'Biology', type: 'Study', status: 'Pending' },
    { id: 2, name: 'Prof. Mary Jane', dept: 'Physics', type: 'Sabbatical', status: 'Pending' },
    { id: 3, name: 'Dr. Robert Brown', dept: 'Chemistry', type: 'Study', status: 'Pending' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dean's Dashboard</h1>
          <p className="text-gray-500">College of Natural & Computational Science</p>
        </div>
        <div className="flex gap-4">
          <Button className="bg-blue-600 gap-2">
            <FileText size={18} /> Global Report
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Pending Leave Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingLeaves.map((leave) => (
                <div key={leave.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                      {leave.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{leave.name}</p>
                      <p className="text-xs text-gray-500">{leave.dept} • {leave.type} Leave</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="text-green-600 hover:bg-green-50">
                      <CheckCircle size={20} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50">
                      <XCircle size={20} />
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-blue-600 text-sm">View All Approvals</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Active Academic Staff (Dept-wise)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead>Male</TableHead>
                  <TableHead>Female</TableHead>
                  <TableHead>Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { name: 'Comp Sci', male: 15, female: 10, total: 25 },
                  { name: 'Biology', male: 12, female: 18, total: 30 },
                  { name: 'Physics', male: 20, female: 5, total: 25 },
                ].map((dept) => (
                  <TableRow key={dept.name}>
                    <TableCell className="font-medium">{dept.name}</TableCell>
                    <TableCell>{dept.male}</TableCell>
                    <TableCell>{dept.female}</TableCell>
                    <TableCell className="font-bold">{dept.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DeanDashboard;