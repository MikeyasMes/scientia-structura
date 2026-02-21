import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Bell } from 'lucide-react';

const Announcements: React.FC = () => {
  const announcements = [
    { id: 1, title: 'End of Semester Exams', content: 'The final exams schedule has been posted on the notice board.', date: '2024-05-15', author: 'Registrar' },
    { id: 2, title: 'Faculty Recruitment 2024', content: 'Applications are invited for the position of Assistant Professor in Computer Science.', date: '2024-05-10', author: 'HR' },
    { id: 3, title: 'Research Grant Awards', content: 'Congratulations to Dr. Sarah for receiving the National Research Foundation grant.', date: '2024-05-08', author: 'Dean Office' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Bell className="text-blue-600" size={32} />
        <h1 className="text-4xl font-bold">Latest Announcements</h1>
      </div>
      
      <div className="grid gap-6">
        {announcements.map((item) => (
          <Card key={item.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl font-bold text-blue-800">{item.title}</CardTitle>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{item.date}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{item.content}</p>
              <div className="flex items-center text-sm text-gray-500">
                <span className="font-medium">Posted by: {item.author}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Announcements;