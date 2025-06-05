import React, { useState } from 'react';
import { 
  BarChart2, 
  Calendar, 
  Download, 
  Users, 
  FileText, 
  Map, 
  AlertTriangle, 
  ArrowRight,
  CircleDot
} from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('month');
  
  const getDateRangeLabel = () => {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
    
    switch (timeRange) {
      case 'week':
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - 7);
        return `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
      case 'month':
        return formatter.format(now);
      case 'quarter':
        const quarterStart = new Date(now);
        quarterStart.setMonth(now.getMonth() - 3);
        return `${quarterStart.toLocaleDateString('en-US', { month: 'short' })} - ${now.toLocaleDateString('en-US', { month: 'short' })} ${now.getFullYear()}`;
      case 'year':
        return now.getFullYear().toString();
      default:
        return formatter.format(now);
    }
  };
  
  const userActivityData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Active Users',
        data: [750, 820, 900, 880, 950, 1100, 980],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
    ],
  };
  
  const contentCreationData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Announcements',
        data: [65, 75, 70, 90, 80, 95],
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
      },
      {
        label: 'Reports',
        data: [45, 60, 55, 70, 65, 80],
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 1,
      },
      {
        label: 'Discussions',
        data: [30, 40, 35, 50, 45, 60],
        backgroundColor: 'rgba(139, 92, 246, 0.5)',
        borderColor: 'rgb(139, 92, 246)',
        borderWidth: 1,
      },
    ],
  };
  
  const issueResolutionData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Reported Issues',
        data: [28, 35, 26, 32],
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        tension: 0.4,
      },
      {
        label: 'Resolved Issues',
        data: [21, 30, 24, 29],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        tension: 0.4,
      },
    ],
  };
  
  const categoryDistributionData = {
    labels: ['Environmental', 'Community', 'Infrastructure', 'Public Safety', 'Transportation', 'Other'],
    datasets: [
      {
        data: [35, 25, 15, 10, 10, 5],
        backgroundColor: [
          'rgba(16, 185, 129, 0.7)',
          'rgba(59, 130, 246, 0.7)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(239, 68, 68, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(107, 114, 128, 0.7)',
        ],
        borderColor: [
          'rgb(16, 185, 129)',
          'rgb(59, 130, 246)',
          'rgb(139, 92, 246)',
          'rgb(239, 68, 68)',
          'rgb(245, 158, 11)',
          'rgb(107, 114, 128)',
        ],
        borderWidth: 1,
      },
    ],
  };
  
  const topCities = [
    { name: 'San Francisco', users: 2453, growth: 12 },
    { name: 'New York', users: 2105, growth: 8 },
    { name: 'Los Angeles', users: 1876, growth: 5 },
    { name: 'Chicago', users: 1432, growth: 10 },
    { name: 'Seattle', users: 1287, growth: 15 },
  ];
  
  const trendingIssues = [
    { name: 'Recycling Program Expansion', category: 'Environmental', mentions: 156 },
    { name: 'Public Park Maintenance', category: 'Community', mentions: 134 },
    { name: 'Biggs Incidents', category: 'Public Safety', mentions: 120 },
    { name: 'Sustainable Transportation', category: 'Transportation', mentions: 98 },
    { name: 'Water Conservation', category: 'Environmental', mentions: 87 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>
          <p className="mt-1 text-sm text-surface-500">
            Platform usage statistics and performance metrics
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <div className="inline-flex items-center rounded-md shadow-sm">
            <button
              className={`inline-flex items-center rounded-l-md px-3 py-2 text-sm font-medium ${
                timeRange === 'week'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-surface-700 hover:bg-surface-50'
              }`}
              onClick={() => setTimeRange('week')}
            >
              Week
            </button>
            <button
              className={`inline-flex items-center px-3 py-2 text-sm font-medium ${
                timeRange === 'month'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-surface-700 hover:bg-surface-50'
              }`}
              onClick={() => setTimeRange('month')}
            >
              Month
            </button>
            <button
              className={`inline-flex items-center px-3 py-2 text-sm font-medium ${
                timeRange === 'quarter'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-surface-700 hover:bg-surface-50'
              }`}
              onClick={() => setTimeRange('quarter')}
            >
              Quarter
            </button>
            <button
              className={`inline-flex items-center rounded-r-md px-3 py-2 text-sm font-medium ${
                timeRange === 'year'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-surface-700 hover:bg-surface-50'
              }`}
              onClick={() => setTimeRange('year')}
            >
              Year
            </button>
          </div>
          
          <button className="btn btn-outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-soft">
        <div className="flex items-center">
          <Calendar className="h-5 w-5 text-surface-500" />
          <span className="ml-2 text-sm font-medium text-surface-700">
            Showing data for: {getDateRangeLabel()}
          </span>
        </div>
        <div className="flex items-center space-x-4 text-sm text-surface-500">
          <div className="flex items-center">
            <div className="h-3 w-3 rounded-full bg-primary-500 mr-1"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center">
            <div className="h-3 w-3 rounded-full bg-surface-300 mr-1"></div>
            <span>Previous</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">14,532</p>
              <p className="text-sm text-surface-500">Total Users</p>
              <div className="mt-1 flex items-center text-success-600">
                <span className="text-xs font-medium">+12% from last month</span>
              </div>
            </div>
            <div className="rounded-full bg-secondary-100 p-3">
              <Users className="h-6 w-6 text-secondary-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">4,291</p>
              <p className="text-sm text-surface-500">Content Posts</p>
              <div className="mt-1 flex items-center text-success-600">
                <span className="text-xs font-medium">+8% from last month</span>
              </div>
            </div>
            <div className="rounded-full bg-primary-100 p-3">
              <FileText className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">51</p>
              <p className="text-sm text-surface-500">Active Cities</p>
              <div className="mt-1 flex items-center text-success-600">
                <span className="text-xs font-medium">+3 from last month</span>
              </div>
            </div>
            <div className="rounded-full bg-accent-100 p-3">
              <Map className="h-6 w-6 text-accent-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">87%</p>
              <p className="text-sm text-surface-500">Issue Resolution Rate</p>
              <div className="mt-1 flex items-center text-success-600">
                <span className="text-xs font-medium">+5% from last month</span>
              </div>
            </div>
            <div className="rounded-full bg-error-100 p-3">
              <AlertTriangle className="h-6 w-6 text-error-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4 flex justify-between items-center">
            <h2 className="text-lg font-medium">User Activity</h2>
            <div className="text-surface-500 text-sm">Daily active users</div>
          </div>
          <div className="p-6">
            <Bar 
              data={userActivityData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top' as const,
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }} 
            />
          </div>
        </div>
        
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4 flex justify-between items-center">
            <h2 className="text-lg font-medium">Content Creation</h2>
            <div className="text-surface-500 text-sm">Monthly breakdown by type</div>
          </div>
          <div className="p-6">
            <Bar 
              data={contentCreationData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top' as const,
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }} 
            />
          </div>
        </div>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4 flex justify-between items-center">
            <h2 className="text-lg font-medium">Issue Resolution</h2>
            <div className="text-surface-500 text-sm">Weekly reported vs resolved issues</div>
          </div>
          <div className="p-6">
            <Line 
              data={issueResolutionData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top' as const,
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }} 
            />
          </div>
        </div>
        
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4 flex justify-between items-center">
            <h2 className="text-lg font-medium">Category Distribution</h2>
            <div className="text-surface-500 text-sm">Content by category</div>
          </div>
          <div className="p-6 flex justify-center">
            <div className="w-64">
              <Pie 
                data={categoryDistributionData} 
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: 'bottom' as const,
                    },
                  },
                }} 
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4">
            <h2 className="text-lg font-medium">Top Cities</h2>
          </div>
          <div className="divide-y divide-surface-200">
            {topCities.map((city, index) => (
              <div key={index} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center">
                  <span className="h-8 w-8 rounded-full bg-surface-200 flex items-center justify-center text-sm font-medium text-surface-700">
                    {index + 1}
                  </span>
                  <span className="ml-3 font-medium text-surface-900">{city.name}</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-4 text-surface-900">{city.users} users</span>
                  <span className="text-sm text-success-600">+{city.growth}%</span>
                </div>
              </div>
            ))}
            <div className="px-6 py-3">
              <button className="w-full text-center text-sm font-medium text-primary-600 hover:text-primary-700">
                View all cities
              </button>
            </div>
          </div>
        </div>
        
        <div className="card overflow-hidden">
          <div className="border-b border-surface-200 px-6 py-4">
            <h2 className="text-lg font-medium">Trending Issues</h2>
          </div>
          <div className="divide-y divide-surface-200">
            {trendingIssues.map((issue, index) => (
              <div key={index} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center">
                  <CircleDot className={`h-4 w-4 ${
                    index === 0 ? 'text-error-500' :
                    index === 1 ? 'text-warning-500' :
                    'text-secondary-500'
                  }`} />
                  <div className="ml-3">
                    <span className="font-medium text-surface-900">{issue.name}</span>
                    <p className="text-xs text-surface-500">{issue.category}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-surface-900">{issue.mentions}</span>
                  <span className="ml-1 text-xs text-surface-500">mentions</span>
                  <ArrowRight className="ml-2 h-4 w-4 text-surface-400" />
                </div>
              </div>
            ))}
            <div className="px-6 py-3">
              <button className="w-full text-center text-sm font-medium text-primary-600 hover:text-primary-700">
                View all trending issues
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;