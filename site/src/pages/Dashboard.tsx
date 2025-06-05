import React, { useState } from 'react';
import { Users, FileText, BarChart2, AlertCircle, Clock, ShieldCheck } from 'lucide-react';
import StatsCard from '../components/ui/StatsCard';
import DataTable from '../components/ui/DataTable';
import { Link } from 'react-router-dom';

const recentIssues = [
  { id: 1, type: 'Abuse Report', location: 'San Francisco', status: 'Urgent', reportedAt: '10 min ago' },
  { id: 2, type: 'Content Flag', location: 'New York', status: 'High', reportedAt: '30 min ago' },
  { id: 3, type: 'Biggs Incident', location: 'Los Angeles', status: 'Critical', reportedAt: '1 hour ago' },
  { id: 4, type: 'User Complaint', location: 'Chicago', status: 'Medium', reportedAt: '2 hours ago' },
  { id: 5, type: 'Verification Request', location: 'Seattle', status: 'Low', reportedAt: '3 hours ago' },
];

const issueColumns = [
  {
    key: 'type' as const,
    header: 'Type',
    render: (row: typeof recentIssues[0]) => (
      <span className="font-medium text-surface-900">{row.type}</span>
    ),
  },
  {
    key: 'location' as const,
    header: 'Location',
  },
  {
    key: 'status' as const,
    header: 'Status',
    render: (row: typeof recentIssues[0]) => {
      let badgeClass = 'badge-gray';
      
      switch (row.status) {
        case 'Critical':
          badgeClass = 'badge-red';
          break;
        case 'Urgent':
          badgeClass = 'badge-red';
          break;
        case 'High':
          badgeClass = 'badge-yellow';
          break;
        case 'Medium':
          badgeClass = 'badge-blue';
          break;
        case 'Low':
          badgeClass = 'badge-green';
          break;
      }
      
      return <span className={`badge ${badgeClass}`}>{row.status}</span>;
    },
  },
  {
    key: 'reportedAt' as const,
    header: 'Reported',
    render: (row: typeof recentIssues[0]) => (
      <div className="flex items-center">
        <Clock className="mr-1 h-3 w-3 text-surface-500" />
        <span className="text-surface-500">{row.reportedAt}</span>
      </div>
    ),
  },
];

const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="flex space-x-3">
          <button className="btn btn-outline">Download Report</button>
          <button className="btn btn-primary">Quick Actions</button>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Users"
          value="14,532"
          change={12}
          icon={Users}
          iconBackground="bg-secondary-100"
          iconColor="text-secondary-600"
        />
        <StatsCard
          title="Content Posts"
          value="4,291"
          change={8}
          icon={FileText}
          iconBackground="bg-primary-100"
          iconColor="text-primary-600"
        />
        <StatsCard
          title="Active Cities"
          value="51"
          change={3}
          icon={BarChart2}
          iconBackground="bg-accent-100"
          iconColor="text-accent-600"
        />
        <StatsCard
          title="Pending Issues"
          value="27"
          change={-5}
          icon={AlertCircle}
          iconBackground="bg-error-100"
          iconColor="text-error-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4">
            <h2 className="text-lg font-medium">Platform Health</h2>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium text-surface-700">System Uptime</p>
                  <p className="text-sm font-medium text-surface-900">99.9%</p>
                </div>
                <div className="h-2 w-full rounded-full bg-surface-200">
                  <div className="h-2 rounded-full bg-success-500" style={{ width: '99.9%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium text-surface-700">Response Time</p>
                  <p className="text-sm font-medium text-surface-900">245ms</p>
                </div>
                <div className="h-2 w-full rounded-full bg-surface-200">
                  <div className="h-2 rounded-full bg-primary-500" style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium text-surface-700">User Satisfaction</p>
                  <p className="text-sm font-medium text-surface-900">92%</p>
                </div>
                <div className="h-2 w-full rounded-full bg-surface-200">
                  <div className="h-2 rounded-full bg-secondary-500" style={{ width: '92%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium text-surface-700">Issue Resolution Time</p>
                  <p className="text-sm font-medium text-surface-900">4.5 hours</p>
                </div>
                <div className="h-2 w-full rounded-full bg-surface-200">
                  <div className="h-2 rounded-full bg-warning-500" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4">
            <h2 className="text-lg font-medium">New User Verification</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between pb-5 border-b border-surface-200">
              <p className="text-xl font-medium">32</p>
              <p className="text-sm text-surface-500">Pending verifications</p>
            </div>
            
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-surface-200 flex items-center justify-center">
                    <Users className="h-5 w-5 text-surface-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-surface-900">Sarah Johnson</p>
                    <p className="text-xs text-surface-500">Los Angeles • 2 hours ago</p>
                  </div>
                </div>
                <button className="btn btn-outline py-1 px-3 text-xs">Verify</button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-surface-200 flex items-center justify-center">
                    <Users className="h-5 w-5 text-surface-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-surface-900">Michael Chen</p>
                    <p className="text-xs text-surface-500">San Francisco • 3 hours ago</p>
                  </div>
                </div>
                <button className="btn btn-outline py-1 px-3 text-xs">Verify</button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-surface-200 flex items-center justify-center">
                    <Users className="h-5 w-5 text-surface-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-surface-900">Emma Rodriguez</p>
                    <p className="text-xs text-surface-500">Chicago • 4 hours ago</p>
                  </div>
                </div>
                <button className="btn btn-outline py-1 px-3 text-xs">Verify</button>
              </div>
            </div>
            
            <div className="mt-5 text-center">
              <Link to="/users" className="text-sm font-medium text-primary-600 hover:text-primary-700">
                View all verification requests
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <div>
        <h2 className="mb-4 text-xl font-medium">Recent Issues</h2>
        <DataTable
          columns={issueColumns}
          data={recentIssues}
          keyExtractor={(row) => row.id}
          onRowClick={(row) => console.log('Clicked on row:', row)}
          actions={
            <Link to="/issues" className="btn btn-primary">
              <AlertCircle className="mr-2 h-4 w-4" />
              View All Issues
            </Link>
          }
          pagination={{
            currentPage,
            totalPages: 3,
            onPageChange: setCurrentPage,
          }}
        />
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Security Alerts</h3>
            <div className="rounded-full bg-error-100 p-2">
              <ShieldCheck className="h-5 w-5 text-error-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-surface-500">Recent security-related activities</p>
          
          <div className="mt-4 space-y-4">
            <div className="flex items-start">
              <div className="h-2 w-2 mt-1.5 rounded-full bg-warning-500"></div>
              <div className="ml-3">
                <p className="text-sm font-medium text-surface-900">Multiple failed login attempts</p>
                <p className="text-xs text-surface-500">3 hours ago • Los Angeles</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="h-2 w-2 mt-1.5 rounded-full bg-error-500"></div>
              <div className="ml-3">
                <p className="text-sm font-medium text-surface-900">Suspicious access pattern detected</p>
                <p className="text-xs text-surface-500">5 hours ago • New York</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="h-2 w-2 mt-1.5 rounded-full bg-success-500"></div>
              <div className="ml-3">
                <p className="text-sm font-medium text-surface-900">System firewall updated</p>
                <p className="text-xs text-surface-500">Yesterday • System</p>
              </div>
            </div>
          </div>
          
          <button className="mt-6 w-full btn btn-outline">
            View Security Center
          </button>
        </div>
        
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-medium">Quick Actions</h3>
          <p className="mt-2 text-sm text-surface-500">Frequently used administrative tasks</p>
          
          <div className="mt-4 grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center rounded-lg border border-surface-200 p-4 text-center transition hover:bg-surface-50">
              <Users className="h-6 w-6 text-secondary-600" />
              <span className="mt-2 text-sm font-medium">Verify Users</span>
            </button>
            
            <button className="flex flex-col items-center justify-center rounded-lg border border-surface-200 p-4 text-center transition hover:bg-surface-50">
              <FileText className="h-6 w-6 text-primary-600" />
              <span className="mt-2 text-sm font-medium">Moderate Content</span>
            </button>
            
            <button className="flex flex-col items-center justify-center rounded-lg border border-surface-200 p-4 text-center transition hover:bg-surface-50">
              <AlertCircle className="h-6 w-6 text-error-600" />
              <span className="mt-2 text-sm font-medium">Handle Reports</span>
            </button>
            
            <button className="flex flex-col items-center justify-center rounded-lg border border-surface-200 p-4 text-center transition hover:bg-surface-50">
              <BarChart2 className="h-6 w-6 text-accent-600" />
              <span className="mt-2 text-sm font-medium">View Analytics</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;