import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { ShieldCheck, UserCog, GraduationCap } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: 'ADMIN' | 'HOD' | 'DEAN') => {
    login(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:border-blue-500 cursor-pointer transition-all hover:shadow-lg" onClick={() => handleLogin('ADMIN')}>
          <CardHeader className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="text-blue-600" size={32} />
            </div>
            <CardTitle>Administrator</CardTitle>
            <CardDescription>Manage departments, staff, and programs</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-blue-600">Login as Admin</Button>
          </CardContent>
        </Card>

        <Card className="hover:border-green-500 cursor-pointer transition-all hover:shadow-lg" onClick={() => handleLogin('HOD')}>
          <CardHeader className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserCog className="text-green-600" size={32} />
            </div>
            <CardTitle>Head of Dept</CardTitle>
            <CardDescription>Manage courses, staff leaves, and reports</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-green-600">Login as HoD</Button>
          </CardContent>
        </Card>

        <Card className="hover:border-purple-500 cursor-pointer transition-all hover:shadow-lg" onClick={() => handleLogin('DEAN')}>
          <CardHeader className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="text-purple-600" size={32} />
            </div>
            <CardTitle>Dean</CardTitle>
            <CardDescription>Approve requests and view college-wide data</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-purple-600">Login as Dean</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;