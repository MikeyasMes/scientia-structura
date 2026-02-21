import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, Building2, GraduationCap, LayoutDashboard, 
  BookOpen, FileText, ClipboardCheck, MessageCircle, 
  Search, Settings, MapPin, Briefcase 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const getAdminLinks = () => [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Departments', path: '/dashboard/admin/departments', icon: Building2 },
    { name: 'Academic Staff', path: '/dashboard/admin/staff', icon: Users },
    { name: 'Heads of Dept', path: '/dashboard/admin/hods', icon: Briefcase },
    { name: 'Programs', path: '/dashboard/admin/programs', icon: GraduationCap },
    { name: 'Campuses', path: '/dashboard/admin/campuses', icon: MapPin },
    { name: 'Announcements', path: '/dashboard/admin/announcements', icon: FileText },
    { name: 'Messages', path: '/dashboard/admin/messages', icon: MessageCircle },
  ];

  const getHoDLinks = () => [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Course Management', path: '/dashboard/hod/courses', icon: BookOpen },
    { name: 'Leave Requests', path: '/dashboard/hod/leaves', icon: ClipboardCheck },
    { name: 'Staff Reports', path: '/dashboard/hod/reports', icon: FileText },
    { name: 'Messages', path: '/dashboard/hod/messages', icon: MessageCircle },
    { name: 'Profile', path: '/dashboard/profile', icon: Settings },
  ];

  const getDeanLinks = () => [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'All Staff', path: '/dashboard/dean/staff', icon: Users },
    { name: 'Leave Approvals', path: '/dashboard/dean/approvals', icon: ClipboardCheck },
    { name: 'College Programs', path: '/dashboard/dean/programs', icon: GraduationCap },
    { name: 'Global Reports', path: '/dashboard/dean/reports', icon: FileText },
    { name: 'Messages', path: '/dashboard/dean/messages', icon: MessageCircle },
    { name: 'Profile', path: '/dashboard/profile', icon: Settings },
  ];

  const links = user.role === 'ADMIN' ? getAdminLinks() : 
                user.role === 'HOD' ? getHoDLinks() : 
                getDeanLinks();

  return (
    <aside className="w-64 bg-white border-r h-[calc(100vh-64px)] overflow-y-auto hidden md:block">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            {user.name.charAt(0)}
          </div>
          <div>
            <h4 className="text-sm font-bold truncate">{user.name}</h4>
            <p className="text-xs text-gray-500">{user.role}</p>
          </div>
        </div>

        <nav className="space-y-1">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                location.pathname === link.path 
                  ? "bg-blue-50 text-blue-700" 
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              <link.icon size={18} />
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;