import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Building2, Users, GraduationCap, MapPin, Search, Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const AdminDashboard: React.FC = () => {
  const stats = [
    { title: 'Departments', count: '12', icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Academic Staff', count: '148', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Programs', count: '24', icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Campuses', count: '3', icon: MapPin, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Administrator Dashboard</h1>
          <p className="text-gray-500">System management and oversight</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input className="pl-10 w-64" placeholder="Search staff, programs..." />
          </div>
          <Button className="bg-blue-600 gap-2">
            <Plus size={18} /> New Record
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
            <CardTitle className="text-xl">Quick Management</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-24 flex-col gap-2">
              <Building2 size={24} />
              Manage Departments
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2">
              <Users size={24} />
              Manage Staff
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2">
              <GraduationCap size={24} />
              Degree Programs
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2">
              <MapPin size={24} />
              Campus Setup
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                    {i}
                  </div>
                  <div>
                    <p className="text-sm font-medium">New HoD assigned to Computer Science</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;