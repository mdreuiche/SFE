import React from 'react';
import { NavLink } from 'react-router-dom';
import { X, Leaf, Home, Users, FileText, BarChart2, FolderTree, AlertCircle, Settings } from 'lucide-react';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: 'Dashboard', to: '/', icon: Home },
  { name: 'User Management', to: '/users', icon: Users },
  { name: 'Content Moderation', to: '/content', icon: FileText },
  { name: 'Analytics', to: '/analytics', icon: BarChart2 },
  { name: 'Categories', to: '/categories', icon: FolderTree },
  { name: 'Issue Resolution', to: '/issues', icon: AlertCircle },
  { name: 'Settings', to: '/settings', icon: Settings },
];

const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      {/* Background overlay */}
      <div className="fixed inset-0 bg-surface-600 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>
      
      {/* Sidebar */}
      <div className="fixed inset-0 z-40 flex">
        <div className="relative flex w-full max-w-xs flex-1 flex-col bg-white pt-5 pb-4 animate-slide-in">
          <div className="absolute top-0 right-0 pt-2 pr-2">
            <button
              type="button"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              onClick={onClose}
            >
              <span className="sr-only">Close sidebar</span>
              <X className="h-6 w-6 text-surface-500" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-center px-4">
            <div className="flex items-center">
              <Leaf className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-semibold text-surface-900">EcoShare</span>
            </div>
          </div>
          
          <div className="mt-5 h-0 flex-1 overflow-y-auto">
            <nav className="flex-1 space-y-1 px-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    isActive
                      ? 'group flex items-center rounded-md px-3 py-2 text-sm font-medium bg-primary-50 text-primary-700'
                      : 'group flex items-center rounded-md px-3 py-2 text-sm font-medium text-surface-700 hover:bg-surface-100 hover:text-surface-900'
                  }
                  onClick={onClose}
                >
                  {({ isActive }) => (
                    <>
                      <item.icon 
                        className={`mr-3 h-5 w-5 flex-shrink-0 ${
                          isActive ? 'text-primary-600' : 'text-surface-400 group-hover:text-surface-600'
                        }`} 
                        aria-hidden="true" 
                      />
                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="border-t border-surface-200 p-4">
            <div className="flex items-center">
              <img
                className="h-9 w-9 rounded-full bg-surface-300"
                src="https://images.pexels.com/photos/7562313/pexels-photo-7562313.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Admin user"
              />
              <div className="ml-3">
                <p className="text-sm font-medium text-surface-900">Admin User</p>
                <p className="text-xs text-surface-500">Super Admin</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileSidebar;