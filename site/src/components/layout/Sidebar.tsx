import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Users, 
  FileText, 
  BarChart2, 
  FolderTree, 
  AlertCircle,
  Hourglass,
  Clock,
  Settings,
  Leaf
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', to: '/', icon: Home },
  { name: 'User Management', to: '/users', icon: Users },
  { name: 'Pending Products', to: '/pending-products', icon: Clock }, // <-- Ajout ici
  { name: 'Content Moderation', to: '/content', icon: FileText },
  { name: 'Analytics', to: '/analytics', icon: BarChart2 },
  { name: 'Categories', to: '/categories', icon: FolderTree },
  { name: 'Issue Resolution', to: '/issues', icon: AlertCircle },
  { name: 'Settings', to: '/settings', icon: Settings },
];

const Sidebar = () => {
  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-grow flex-col overflow-y-auto border-r border-surface-200 bg-white pt-5">
        <div className="flex items-center justify-center px-4">
          <div className="flex items-center">
            <Leaf className="h-8 w-8 text-primary-600" />
            <span className="ml-2 text-xl font-semibold text-surface-900">EcoShare</span>
          </div>
        </div>
        <div className="mt-6 flex flex-grow flex-col">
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
  );
};

export default Sidebar;