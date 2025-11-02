import React from 'react';
import { Bell, User } from 'lucide-react';
import useAuthStore from '@/store/authStore';
import { Badge } from '@/components/ui/badge';

const Navbar = () => {
  const { user } = useAuthStore();

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back, {user?.name || 'Student'}!</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-100">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              {user?.name?.[0]?.toUpperCase() || 'S'}
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900">{user?.name || 'Student'}</p>
              <p className="text-xs text-gray-500">{user?.email || 'student@example.com'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
