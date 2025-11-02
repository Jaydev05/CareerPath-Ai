import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  BookOpen, 
  Brain, 
  FileText, 
  Award,
  Library,
  User,
  LogOut,
  Settings
} from 'lucide-react';
import useAuthStore from '@/store/authStore';
import { cn } from '@/utils/cn';

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAuthStore();

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'Stage 1 - Marks', path: '/stage1' },
    { icon: Brain, label: 'Stage 1.5 - Aptitude', path: '/stage1.5' },
    { icon: FileText, label: 'Stage 2 - Exams', path: '/stage2' },
    { icon: Library, label: 'Notes Library', path: '/notes' },
    { icon: Award, label: 'Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col sticky top-0">
      <div className="p-6">
        <Link to="/dashboard">
          <h2 className="text-2xl font-bold text-blue-600">CareerPath AI</h2>
        </Link>
        <p className="text-xs text-gray-500 mt-1">Discover Your Domain</p>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute left-0 w-1 h-8 bg-blue-600 rounded-r"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
