import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Search, ChevronDown } from 'lucide-react';

interface HeaderProps {
  openSidebar: () => void;
}

const pageNames: Record<string, string> = {
  '/': 'Dashboard',
  '/users': 'User Management',
  '/pending products' : 'Pending Products',
  '/content': 'Content Moderation',
  '/analytics': 'Analytics',
  '/categories': 'Category Management',
  '/issues': 'Issue Resolution',
  '/settings': 'Settings',
};

const Header: React.FC<HeaderProps> = ({ openSidebar }) => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();
  
  const pathSegments = location.pathname.split('/').filter(segment => segment);
  const basePath = pathSegments.length > 0 ? `/${pathSegments[0]}` : '/';
  const pageName = pageNames[basePath] || 'Not Found';

  return (
    <header className="z-10 bg-white shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex">
            <button
              type="button"
              className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-surface-600 hover:bg-surface-100 hover:text-surface-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              onClick={openSidebar}
            >
              <span className="sr-only">Open sidebar</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
            <div className="flex flex-shrink-0 items-center">
              <h1 className="text-lg font-semibold text-surface-900 hidden md:block">{pageName}</h1>
            </div>
          </div>
          <div className="hidden md:ml-4 md:flex md:flex-1 md:items-center md:justify-center lg:ml-6">
            <div className="relative w-full max-w-lg">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-surface-400" aria-hidden="true" />
              </div>
              <input
                type="search"
                className="input pl-10"
                placeholder="Search across users, content, and reports..."
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                type="button"
                className="relative rounded-full p-1 text-surface-600 hover:bg-surface-100 hover:text-surface-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <span className="sr-only">View notifications</span>
                <Bell className="h-6 w-6" aria-hidden="true" />
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-error-500 ring-2 ring-white"></span>
              </button>
              
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 origin-top-right divide-y divide-surface-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-fade-in">
                  <div className="p-3">
                    <h3 className="text-sm font-medium text-surface-900">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    <div className="p-3 hover:bg-surface-50 cursor-pointer">
                      <div className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-error-500 mt-1.5 mr-2"></div>
                        <div>
                          <p className="text-sm text-surface-900">New abuse report submitted</p>
                          <p className="text-xs text-surface-500">2 minutes ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 hover:bg-surface-50 cursor-pointer">
                      <div className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-error-500 mt-1.5 mr-2"></div>
                        <div>
                          <p className="text-sm text-surface-900">"Biggs" incident reported in Los Angeles</p>
                          <p className="text-xs text-surface-500">10 minutes ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 hover:bg-surface-50 cursor-pointer">
                      <div className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-warning-500 mt-1.5 mr-2"></div>
                        <div>
                          <p className="text-sm text-surface-900">New user awaiting verification</p>
                          <p className="text-xs text-surface-500">30 minutes ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-2">
                    <button className="w-full rounded-md px-3 py-2 text-sm text-center text-primary-600 hover:bg-primary-50">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center">
              <button className="flex items-center text-sm">
                <img
                  className="h-8 w-8 rounded-full bg-surface-300"
                  src="https://images.pexels.com/photos/7562313/pexels-photo-7562313.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Admin user"
                />
                <span className="hidden ml-2 text-sm font-medium text-surface-900 lg:block">Admin User</span>
                <ChevronDown className="ml-1 h-4 w-4 text-surface-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex md:hidden px-4 py-2 sm:px-6 lg:px-8 border-t border-surface-200">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-surface-400" aria-hidden="true" />
          </div>
          <input
            type="search"
            className="input pl-10"
            placeholder="Search..."
          />
        </div>
      </div>
    </header>
  );
};

export default Header;