import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Send, User, Search } from 'lucide-react';

const Messaging: React.FC = () => {
  const [activeChat, setActiveChat] = useState(0);
  const contacts = [
    { id: 0, name: 'Dean Office', role: 'DEAN', lastMsg: 'The leave request has been approved.' },
    { id: 1, name: 'Admin - Sarah', role: 'ADMIN', lastMsg: 'Please update the department staff list.' },
    { id: 2, name: 'HoD Biology', role: 'HOD', lastMsg: 'Meeting at 2 PM today.' },
  ];

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Messages</h1>
      
      <div className="flex-1 flex gap-6 bg-white rounded-xl border overflow-hidden">
        {/* Contact List */}
        <div className="w-80 border-r flex flex-col">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <Input className="pl-9" placeholder="Search contacts..." />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {contacts.map((contact) => (
              <div 
                key={contact.id} 
                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors flex items-center gap-3 ${activeChat === contact.id ? 'bg-blue-50 border-r-4 border-blue-600' : ''}`}
                onClick={() => setActiveChat(contact.id)}
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold">
                  {contact.name.charAt(0)}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between">
                    <p className="text-sm font-bold truncate">{contact.name}</p>
                    <span className="text-[10px] text-gray-400">{contact.role}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{contact.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3 bg-gray-50/50">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
              {contacts[activeChat].name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold">{contacts[activeChat].name}</p>
              <p className="text-xs text-green-600 font-medium">Online</p>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto bg-gray-50/30">
            <div className="flex flex-col gap-4">
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none border max-w-[70%] text-sm">
                  Hello! How can I help you today?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none max-w-[70%] text-sm">
                  {contacts[activeChat].lastMsg}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <Input placeholder="Type your message..." className="flex-1" />
              <Button className="bg-blue-600">
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messaging;