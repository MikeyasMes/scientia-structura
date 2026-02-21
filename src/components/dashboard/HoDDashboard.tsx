import React from 'react';
import { 
  Users, 
  BookOpen, 
  FileText, 
  Plus, 
  Edit, 
  ClipboardList,
  PieChart
} from 'lucide-react';
import { Card, Button } from '../ui/CustomUI';
import { toast } from 'sonner';

const MOCK_LEAVE_REQUESTS = [
  { id: 'l1', staffName: 'Dr. Jane Smith', type: 'Study', status: 'Pending', date: '2024-05-10', department: 'Computer Science' },
  { id: 'l2', staffName: 'Dr. Alice Wilson', type: 'Sabbatical', status: 'Approved', date: '2024-06-15', department: 'Computer Science' },
];

export const HoDDashboard = () => (
  <div className="space-y-6">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <h2 className="text-2xl font-bold text-gray-800">Department: Computer Science</h2>
      <div className="flex gap-2">
        <Button variant="outline"><FileText className="w-4 h-4 mr-2" /> Generate Report</Button>
        <Button><Plus className="w-4 h-4 mr-2" /> Offer New Course</Button>
      </div>
    </div>

    <div className="grid lg:grid-cols-3 gap-6">
      <Card title="Course Management" icon={BookOpen} className="lg:col-span-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-gray-500">
                <th className="pb-3 font-medium">Code</th>
                <th className="pb-3 font-medium">Title</th>
                <th className="pb-3 font-medium">Staff</th>
                <th className="pb-3 font-medium">Credits</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { code: 'CS-101', title: 'Intro to CS', staff: 'Dr. John Doe', credits: 4 },
                { code: 'CS-202', title: 'Data Structures', staff: 'Dr. Alice Wilson', credits: 3 },
                { code: 'CS-301', title: 'Algorithms', staff: 'Prof. Mark V.', credits: 4 },
              ].map((course, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-mono font-bold text-blue-600">{course.code}</td>
                  <td className="py-4">{course.title}</td>
                  <td className="py-4">{course.staff}</td>
                  <td className="py-4">{course.credits}</td>
                  <td className="py-4 text-right">
                    <button className="hover:text-blue-600"><Edit className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Leave Requests" icon={ClipboardList}>
        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl">
            <p className="text-sm font-semibold text-blue-900 mb-3">Submit New Leave Form</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="text-xs py-2 bg-white" onClick={() => toast.success('Study leave request submitted')}>Study Leave</Button>
              <Button variant="outline" className="text-xs py-2 bg-white" onClick={() => toast.success('Sabbatical request submitted')}>Sabbatical</Button>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">My Staff Leave Status</p>
            {MOCK_LEAVE_REQUESTS.map(req => (
              <div key={req.id} className="flex items-center justify-between text-sm p-2 hover:bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-700">{req.staffName}</span>
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                  req.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <Card title="Academic Staff" icon={Users}>
        <div className="space-y-3">
          {[
            { name: 'Dr. John Doe', role: 'Asst. Professor', gender: 'Male' },
            { name: 'Dr. Alice Wilson', role: 'Professor', gender: 'Female' },
            { name: 'Prof. Mark V.', role: 'Assoc. Professor', gender: 'Male' },
          ].map((staff, i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {staff.name.split(' ').pop()?.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{staff.name}</p>
                  <p className="text-xs text-gray-500">{staff.role}</p>
                </div>
              </div>
              <span className="text-[10px] bg-gray-100 px-2 py-1 rounded-full text-gray-600">{staff.gender}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Reports & Analytics" icon={PieChart}>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 font-medium">Gender Distribution</span>
              <span className="font-bold">48 Total</span>
            </div>
            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden flex">
              <div className="bg-blue-500 h-full w-[65%]" />
              <div className="bg-pink-500 h-full w-[35%]" />
            </div>
            <div className="flex justify-between text-xs text-gray-500 font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500" /> Male (31)
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-pink-500" /> Female (17)
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-50 grid grid-cols-2 gap-3">
            <Button variant="outline" className="text-xs">Staff Leave Report</Button>
            <Button variant="outline" className="text-xs">Course Offering</Button>
          </div>
        </div>
      </Card>
    </div>
  </div>
);