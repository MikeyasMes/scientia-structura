import React from 'react';
import { 
  Users, 
  BookOpen, 
  ClipboardList,
  MessageSquare,
  FileBarChart,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { Card, Button } from '../ui/CustomUI';
import { toast } from 'sonner';

const DEPT_STATS = [
  { name: 'Computer Science', male: 18, female: 12, total: 30 },
  { name: 'Biology', male: 15, female: 20, total: 35 },
  { name: 'Physics', male: 22, female: 8, total: 30 },
];

export const DeanDashboard = () => (
  <div className="space-y-6">
    <Card title="College Faculty Statistics" icon={FileBarChart} className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Staff', value: '145', color: 'text-gray-900' },
          { label: 'Active', value: '112', color: 'text-green-600' },
          { label: 'On Leave', value: '24', color: 'text-amber-600' },
          { label: 'Sabbatical', value: '9', color: 'text-purple-600' },
        ].map((s, i) => (
          <div key={i} className="p-4 bg-gray-50 rounded-2xl">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">{s.label}</p>
            <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-gray-400 border-b">
              <th className="pb-4 font-bold">Department</th>
              <th className="pb-4 font-bold text-center">Male</th>
              <th className="pb-4 font-bold text-center">Female</th>
              <th className="pb-4 font-bold text-center">Total</th>
              <th className="pb-4"></th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {DEPT_STATS.map((dept, i) => (
              <tr key={i} className="border-b last:border-0 hover:bg-gray-50/50">
                <td className="py-4 font-bold text-gray-700">{dept.name}</td>
                <td className="py-4 text-center font-medium text-blue-600">{dept.male}</td>
                <td className="py-4 text-center font-medium text-pink-600">{dept.female}</td>
                <td className="py-4 text-center font-bold">{dept.total}</td>
                <td className="py-4 text-right">
                  <Button variant="ghost" className="text-xs font-bold text-blue-600">View Programs</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>

    <div className="grid lg:grid-cols-2 gap-6">
      <Card title="Pending Leave Approvals" icon={ClipboardList}>
        <div className="space-y-4">
          {[
            { id: 1, name: 'Dr. Jane Smith', dept: 'Biology', type: 'Study', date: 'May 12' },
            { id: 2, name: 'Dr. Robert Brown', dept: 'Physics', type: 'Sabbatical', date: 'May 14' },
          ].map(req => (
            <div key={req.id} className="p-5 border border-gray-100 rounded-2xl hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-black text-gray-900 group-hover:text-blue-600 transition-colors">{req.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{req.dept} • {req.type} Leave</p>
                </div>
                <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-full uppercase">{req.date}</span>
              </div>
              <div className="flex gap-3">
                <Button className="flex-1 py-2 text-xs font-bold" onClick={() => toast.success('Request Approved')}>
                  <CheckCircle className="w-3 h-3 mr-1" /> Approve
                </Button>
                <Button variant="danger" className="flex-1 py-2 text-xs font-bold" onClick={() => toast.error('Request Rejected')}>
                  <XCircle className="w-3 h-3 mr-1" /> Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Direct Communication" icon={MessageSquare}>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 text-xs font-bold">Message HoDs</Button>
            <Button variant="outline" className="flex-1 text-xs font-bold">Message Admin</Button>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl space-y-3">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Recent Activity</p>
            <div className="space-y-2">
              <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-blue-200 cursor-pointer transition-colors">
                <div className="flex justify-between items-center mb-1">
                   <span className="font-bold text-xs">Admin Office</span>
                   <span className="text-[9px] text-gray-400">10:45 AM</span>
                </div>
                <p className="text-[11px] text-gray-600 line-clamp-1">The annual faculty budget review is ready for your signature.</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-blue-200 cursor-pointer transition-colors">
                <div className="flex justify-between items-center mb-1">
                   <span className="font-bold text-xs">HoD - Comp Science</span>
                   <span className="text-[9px] text-gray-400">Yesterday</span>
                </div>
                <p className="text-[11px] text-gray-600 line-clamp-1">Requesting a meeting regarding the new PhD Lab equipment.</p>
              </div>
            </div>
          </div>
          <Button variant="ghost" className="w-full text-xs font-bold text-blue-600">Open Full Messaging Center</Button>
        </div>
      </Card>
    </div>
  </div>
);