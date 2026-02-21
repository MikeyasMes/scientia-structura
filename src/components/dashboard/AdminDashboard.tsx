import React from 'react';
import { 
  Users, 
  BookOpen, 
  Building2, 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Bell,
  Search
} from 'lucide-react';
import { Card, Button, Input } from '../ui/CustomUI';

const MOCK_DEPARTMENTS = [
  { id: '1', name: 'Computer Science' },
  { id: '2', name: 'Biology' },
  { id: '3', name: 'Physics' },
];

const MOCK_PROGRAMS = [
  { id: '1', name: 'Computer Science', type: 'Undergraduate' },
  { id: '2', name: 'Data Science', type: 'MSc' },
  { id: '3', name: 'Computational Physics', type: 'PhD' },
];

export const AdminDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[
        { label: 'Departments', count: '12', icon: Building2, color: 'bg-blue-500' },
        { label: 'Staff Members', count: '145', icon: Users, color: 'bg-emerald-500' },
        { label: 'Programs', count: '24', icon: BookOpen, color: 'bg-amber-500' },
        { label: 'Active Requests', count: '8', icon: Bell, color: 'bg-purple-500' },
      ].map((stat, i) => (
        <Card key={i} className="flex items-center gap-4 py-4">
          <div className={`p-3 rounded-xl ${stat.color} text-white`}>
            <stat.icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.count}</p>
          </div>
        </Card>
      ))}
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <Card title="Department Management" icon={Building2}>
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
             <Input placeholder="Search departments..." className="flex-1" />
             <Button variant="outline"><Search className="w-4 h-4" /></Button>
          </div>
          {MOCK_DEPARTMENTS.map(dept => (
            <div key={dept.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">{dept.name}</span>
              <div className="flex gap-2">
                <button className="p-1 hover:text-blue-600"><Edit className="w-4 h-4" /></button>
                <button className="p-1 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
          <Button variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" /> Add Department
          </Button>
        </div>
      </Card>

      <Card title="Program Management" icon={BookOpen}>
        <div className="space-y-4">
          {MOCK_PROGRAMS.map(prog => (
            <div key={prog.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{prog.name}</p>
                <p className="text-xs text-gray-500">{prog.type}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-1 hover:text-blue-600"><Edit className="w-4 h-4" /></button>
                <button className="p-1 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
          <Button variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" /> Create New Program
          </Button>
        </div>
      </Card>
    </div>

    <Card title="Global Communications" icon={Bell}>
      <div className="space-y-4">
        <Input label="Announcement Title" placeholder="Enter title..." />
        <textarea 
          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none h-32 bg-gray-50/50"
          placeholder="Compose global announcement to all staff and HoDs..."
        />
        <Button className="w-full">Send Message</Button>
      </div>
    </Card>
  </div>
);