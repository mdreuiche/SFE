import React, { useState } from 'react';
import { 
  AlertCircle, 
  Search, 
  Filter, 
  CheckCircle, 
  Clock, 
  XCircle,
  Users,
  MapPin,
  Calendar,
  MessageSquare,
  Eye,
  MoreHorizontal,
  ExternalLink
} from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import Modal from '../components/ui/Modal';

interface Issue {
  id: number;
  title: string;
  type: 'abuse' | 'report' | 'biggs' | 'complaint';
  reporter: string;
  location: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  reportedAt: string;
  updatedAt: string;
  assignedTo?: string;
  description: string;
}

const mockIssues: Issue[] = [
  { 
    id: 1, 
    title: 'Inappropriate Content in Community Forum', 
    type: 'abuse', 
    reporter: 'John Smith', 
    location: 'San Francisco', 
    status: 'open', 
    priority: 'high', 
    reportedAt: '2023-06-10T14:30:00', 
    updatedAt: '2023-06-10T14:30:00',
    description: 'User posted inappropriate content that violates community guidelines in the environmental forum.',
  },
  { 
    id: 2, 
    title: 'Persistent Spam Messages', 
    type: 'abuse', 
    reporter: 'Sarah Johnson', 
    location: 'Los Angeles', 
    status: 'in_progress', 
    priority: 'medium', 
    reportedAt: '2023-06-09T09:45:00', 
    updatedAt: '2023-06-10T11:20:00',
    assignedTo: 'Michael Chen',
    description: 'Multiple spam messages being sent to users promoting external services.',
  },
  { 
    id: 3, 
    title: 'Biggs Incident at Central Park', 
    type: 'biggs', 
    reporter: 'Emma Rodriguez', 
    location: 'New York', 
    status: 'open', 
    priority: 'critical', 
    reportedAt: '2023-06-10T10:15:00', 
    updatedAt: '2023-06-10T10:15:00',
    description: 'Major Biggs incident reported near the fountain area. Multiple community members affected. Requires immediate intervention.',
  },
  { 
    id: 4, 
    title: 'Fake User Accounts', 
    type: 'abuse', 
    reporter: 'David Kim', 
    location: 'Seattle', 
    status: 'resolved', 
    priority: 'high', 
    reportedAt: '2023-06-08T16:30:00', 
    updatedAt: '2023-06-09T14:45:00',
    assignedTo: 'Lisa Wang',
    description: 'Multiple fake accounts created with similar patterns, possibly for vote manipulation.',
  },
  { 
    id: 5, 
    title: 'Inaccurate Report Data', 
    type: 'report', 
    reporter: 'Omar Patel', 
    location: 'Chicago', 
    status: 'closed', 
    priority: 'low', 
    reportedAt: '2023-06-07T11:20:00', 
    updatedAt: '2023-06-09T09:30:00',
    assignedTo: 'Julia Martinez',
    description: 'Environmental report contains inaccurate data about local pollution levels.',
  },
  { 
    id: 6, 
    title: 'Community Guidelines Violation', 
    type: 'complaint', 
    reporter: 'Alex Thompson', 
    location: 'Miami', 
    status: 'in_progress', 
    priority: 'medium', 
    reportedAt: '2023-06-09T15:45:00', 
    updatedAt: '2023-06-10T10:30:00',
    assignedTo: 'Emma Rodriguez',
    description: 'User repeatedly violating community guidelines in discussion threads about recycling initiatives.',
  },
  { 
    id: 7, 
    title: 'Suspected Account Hijacking', 
    type: 'abuse', 
    reporter: 'Sophia Chen', 
    location: 'Boston', 
    status: 'open', 
    priority: 'high', 
    reportedAt: '2023-06-10T08:15:00', 
    updatedAt: '2023-06-10T08:15:00',
    description: 'Unusual activity on account suggesting it may have been compromised.',
  },
  { 
    id: 8, 
    title: 'Biggs Incident Near Downtown', 
    type: 'biggs', 
    reporter: 'James Wilson', 
    location: 'Los Angeles', 
    status: 'in_progress', 
    priority: 'critical', 
    reportedAt: '2023-06-10T12:30:00', 
    updatedAt: '2023-06-10T13:45:00',
    assignedTo: 'Sarah Johnson',
    description: 'Biggs incident reported in downtown area affecting multiple community resources. Coordination with local authorities required.',
  },
];

const team = [
  { id: 1, name: 'Michael Chen', role: 'Senior Moderator', available: true },
  { id: 2, name: 'Lisa Wang', role: 'Content Specialist', available: true },
  { id: 3, name: 'Emma Rodriguez', role: 'Community Manager', available: false },
  { id: 4, name: 'Sarah Johnson', role: 'Crisis Response', available: true },
  { id: 5, name: 'Julia Martinez', role: 'Support Agent', available: true },
];

const IssueResolution = () => {
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [updatingPriority, setUpdatingPriority] = useState(false);
  const [assigningTo, setAssigningTo] = useState(false);

  const handleUpdateStatus = (issueId: number, newStatus: Issue['status']) => {
    setIssues(issues.map(issue => 
      issue.id === issueId 
        ? { 
            ...issue, 
            status: newStatus, 
            updatedAt: new Date().toISOString() 
          } 
        : issue
    ));
    setUpdatingStatus(false);
  };

  const handleUpdatePriority = (issueId: number, newPriority: Issue['priority']) => {
    setIssues(issues.map(issue => 
      issue.id === issueId 
        ? { 
            ...issue, 
            priority: newPriority, 
            updatedAt: new Date().toISOString() 
          } 
        : issue
    ));
    setUpdatingPriority(false);
  };

  const handleAssignTo = (issueId: number, assignee: string) => {
    setIssues(issues.map(issue => 
      issue.id === issueId 
        ? { 
            ...issue, 
            assignedTo: assignee, 
            status: issue.status === 'open' ? 'in_progress' : issue.status,
            updatedAt: new Date().toISOString() 
          } 
        : issue
    ));
    setAssigningTo(false);
  };

  const filteredIssues = issues.filter(issue => {
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || issue.priority === priorityFilter;
    const matchesType = typeFilter === 'all' || issue.type === typeFilter;
    const matchesSearch = searchTerm === '' || 
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesPriority && matchesType && matchesSearch;
  });

  const getPriorityClass = (priority: Issue['priority']) => {
    switch (priority) {
      case 'critical':
        return 'badge-red';
      case 'high':
        return 'badge-yellow';
      case 'medium':
        return 'badge-blue';
      case 'low':
        return 'badge-green';
      default:
        return 'badge-gray';
    }
  };

  const getStatusIcon = (status: Issue['status']) => {
    switch (status) {
      case 'open':
        return <AlertCircle className="h-4 w-4 text-warning-500" />;
      case 'in_progress':
        return <Clock className="h-4 w-4 text-secondary-500" />;
      case 'resolved':
        return <CheckCircle className="h-4 w-4 text-success-500" />;
      case 'closed':
        return <XCircle className="h-4 w-4 text-surface-500" />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: Issue['type']) => {
    switch (type) {
      case 'abuse':
        return <AlertCircle className="h-5 w-5 text-error-500" />;
      case 'report':
        return <MessageSquare className="h-5 w-5 text-secondary-500" />;
      case 'biggs':
        return <AlertCircle className="h-5 w-5 text-error-500" />;
      case 'complaint':
        return <MessageSquare className="h-5 w-5 text-warning-500" />;
      default:
        return null;
    }
  };

  const getStatusClass = (status: Issue['status']) => {
    switch (status) {
      case 'open':
        return 'bg-warning-100 text-warning-700';
      case 'in_progress':
        return 'bg-secondary-100 text-secondary-700';
      case 'resolved':
        return 'bg-success-100 text-success-700';
      case 'closed':
        return 'bg-surface-100 text-surface-700';
      default:
        return 'bg-surface-100 text-surface-700';
    }
  };

  const issueColumns = [
    {
      key: 'title' as const,
      header: 'Issue',
      render: (issue: Issue) => (
        <div className="flex items-start">
          <div className="flex-shrink-0 mt-1">
            {getTypeIcon(issue.type)}
          </div>
          <div className="ml-3">
            <p className="font-medium text-surface-900">{issue.title}</p>
            <div className="flex items-center text-xs text-surface-500 mt-1">
              <MapPin className="h-3 w-3 mr-1" />
              <span>{issue.location}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'type' as const,
      header: 'Type',
      render: (issue: Issue) => {
        const typeLabels = {
          abuse: 'Abuse',
          report: 'Report',
          biggs: 'Biggs',
          complaint: 'Complaint'
        };
        
        const typeClasses = {
          abuse: 'badge-red',
          report: 'badge-blue',
          biggs: 'badge-purple',
          complaint: 'badge-yellow'
        };
        
        return (
          <span className={`badge ${typeClasses[issue.type]}`}>
            {typeLabels[issue.type]}
          </span>
        );
      },
    },
    {
      key: 'priority' as const,
      header: 'Priority',
      render: (issue: Issue) => {
        const priorityLabels = {
          low: 'Low',
          medium: 'Medium',
          high: 'High',
          critical: 'Critical'
        };
        
        return (
          <span className={`badge ${getPriorityClass(issue.priority)}`}>
            {priorityLabels[issue.priority]}
          </span>
        );
      },
    },
    {
      key: 'status' as const,
      header: 'Status',
      render: (issue: Issue) => {
        const statusLabels = {
          open: 'Open',
          in_progress: 'In Progress',
          resolved: 'Resolved',
          closed: 'Closed'
        };
        
        return (
          <div className="flex items-center space-x-1">
            {getStatusIcon(issue.status)}
            <span>{statusLabels[issue.status]}</span>
          </div>
        );
      },
    },
    {
      key: 'assignedTo' as const,
      header: 'Assigned To',
      render: (issue: Issue) => (
        <div>
          {issue.assignedTo ? (
            <div className="flex items-center">
              <div className="h-6 w-6 rounded-full bg-surface-200 flex items-center justify-center mr-2">
                <span className="text-xs font-medium text-surface-600">
                  {issue.assignedTo.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <span>{issue.assignedTo}</span>
            </div>
          ) : (
            <span className="text-surface-500">Unassigned</span>
          )}
        </div>
      ),
    },
    {
      key: 'reportedAt' as const,
      header: 'Reported',
      render: (issue: Issue) => {
        const date = new Date(issue.reportedAt);
        return date.toLocaleDateString('en-US', { 
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      },
    },
    {
      key: 'actions' as const,
      header: 'Actions',
      width: 'w-16',
      render: (issue: Issue) => (
        <div className="flex items-center">
          <div className="relative group">
            <button className="btn btn-ghost p-1 rounded-full">
              <MoreHorizontal className="h-4 w-4 text-surface-500" />
            </button>
            <div className="absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10 hidden group-hover:block">
              <div className="py-1">
                <button 
                  className="flex w-full items-center px-4 py-2 text-sm text-surface-700 hover:bg-surface-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIssue(issue);
                    setShowDetails(true);
                  }}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </button>
                <button 
                  className="flex w-full items-center px-4 py-2 text-sm text-surface-700 hover:bg-surface-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(`/issues/${issue.id}`, '_blank');
                  }}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open in New Tab
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Issue Resolution</h1>
          <p className="mt-1 text-sm text-surface-500">
            Handle reports, abuse cases, and urgent interventions
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <div className="relative max-w-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-surface-400" />
            </div>
            <input
              type="search"
              className="input pl-10"
              placeholder="Search issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center">
            <Filter className="h-5 w-5 text-surface-500 mr-2" />
            <span className="text-sm font-medium text-surface-700">Filters:</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-surface-700 mb-1">Status</label>
              <select 
                className="select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-surface-700 mb-1">Priority</label>
              <select 
                className="select"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="all">All Priorities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-surface-700 mb-1">Type</label>
              <select 
                className="select"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="abuse">Abuse</option>
                <option value="report">Report</option>
                <option value="biggs">Biggs</option>
                <option value="complaint">Complaint</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <div 
          className={`card p-6 cursor-pointer transition-all ${statusFilter === 'open' ? 'bg-warning-50 border-2 border-warning-500' : 'hover:bg-surface-50'}`}
          onClick={() => setStatusFilter(statusFilter === 'open' ? 'all' : 'open')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {issues.filter(i => i.status === 'open').length}
              </p>
              <p className="text-sm text-surface-500">Open Issues</p>
            </div>
            <div className={`rounded-full p-3 ${statusFilter === 'open' ? 'bg-warning-100' : 'bg-surface-100'}`}>
              <AlertCircle className={`h-6 w-6 ${statusFilter === 'open' ? 'text-warning-500' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
        
        <div 
          className={`card p-6 cursor-pointer transition-all ${statusFilter === 'in_progress' ? 'bg-secondary-50 border-2 border-secondary-500' : 'hover:bg-surface-50'}`}
          onClick={() => setStatusFilter(statusFilter === 'in_progress' ? 'all' : 'in_progress')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {issues.filter(i => i.status === 'in_progress').length}
              </p>
              <p className="text-sm text-surface-500">In Progress</p>
            </div>
            <div className={`rounded-full p-3 ${statusFilter === 'in_progress' ? 'bg-secondary-100' : 'bg-surface-100'}`}>
              <Clock className={`h-6 w-6 ${statusFilter === 'in_progress' ? 'text-secondary-500' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
        
        <div 
          className={`card p-6 cursor-pointer transition-all ${typeFilter === 'biggs' ? 'bg-error-50 border-2 border-error-500' : 'hover:bg-surface-50'}`}
          onClick={() => setTypeFilter(typeFilter === 'biggs' ? 'all' : 'biggs')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {issues.filter(i => i.type === 'biggs').length}
              </p>
              <p className="text-sm text-surface-500">Biggs Incidents</p>
            </div>
            <div className={`rounded-full p-3 ${typeFilter === 'biggs' ? 'bg-error-100' : 'bg-surface-100'}`}>
              <AlertCircle className={`h-6 w-6 ${typeFilter === 'biggs' ? 'text-error-500' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
        
        <div 
          className={`card p-6 cursor-pointer transition-all ${priorityFilter === 'critical' ? 'bg-error-50 border-2 border-error-500' : 'hover:bg-surface-50'}`}
          onClick={() => setPriorityFilter(priorityFilter === 'critical' ? 'all' : 'critical')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {issues.filter(i => i.priority === 'critical').length}
              </p>
              <p className="text-sm text-surface-500">Critical Priority</p>
            </div>
            <div className={`rounded-full p-3 ${priorityFilter === 'critical' ? 'bg-error-100' : 'bg-surface-100'}`}>
              <AlertCircle className={`h-6 w-6 ${priorityFilter === 'critical' ? 'text-error-500' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
      </div>

      <DataTable
        columns={issueColumns}
        data={filteredIssues}
        keyExtractor={(issue) => issue.id}
        onRowClick={(issue) => {
          setSelectedIssue(issue);
          setShowDetails(true);
        }}
        pagination={{
          currentPage,
          totalPages: Math.ceil(filteredIssues.length / 8),
          onPageChange: setCurrentPage,
        }}
      />

      {/* Issue Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title={selectedIssue?.title || 'Issue Details'}
        size="lg"
      >
        {selectedIssue && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-md ${
                    selectedIssue.type === 'biggs' ? 'bg-error-100' :
                    selectedIssue.type === 'abuse' ? 'bg-error-100' :
                    selectedIssue.type === 'report' ? 'bg-secondary-100' :
                    'bg-warning-100'
                  }`}>
                    {getTypeIcon(selectedIssue.type)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className={`badge ${
                        selectedIssue.type === 'biggs' ? 'badge-purple' :
                        selectedIssue.type === 'abuse' ? 'badge-red' :
                        selectedIssue.type === 'report' ? 'badge-blue' :
                        'badge-yellow'
                      }`}>
                        {selectedIssue.type.charAt(0).toUpperCase() + selectedIssue.type.slice(1)}
                      </span>
                      <span className={`badge ${getPriorityClass(selectedIssue.priority)}`}>
                        {selectedIssue.priority.charAt(0).toUpperCase() + selectedIssue.priority.slice(1)} Priority
                      </span>
                    </div>
                    <p className="text-surface-500 text-sm">ID: #{selectedIssue.id}</p>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 text-sm text-surface-500">
                    <Users className="h-4 w-4" />
                    <span>Reported by: <span className="font-medium text-surface-700">{selectedIssue.reporter}</span></span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-surface-500 mt-1">
                    <MapPin className="h-4 w-4" />
                    <span>Location: <span className="font-medium text-surface-700">{selectedIssue.location}</span></span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-surface-500 mt-1">
                    <Calendar className="h-4 w-4" />
                    <span>Reported on: <span className="font-medium text-surface-700">
                      {new Date(selectedIssue.reportedAt).toLocaleString()}
                    </span></span>
                  </div>
                </div>
              </div>
              
              <div className="bg-surface-50 p-3 rounded-md">
                <div className="mb-2">
                  <span className="text-sm font-medium text-surface-700">Current Status</span>
                  <div className={`flex items-center space-x-1 mt-1 p-1 rounded ${getStatusClass(selectedIssue.status)}`}>
                    {getStatusIcon(selectedIssue.status)}
                    <span className="font-medium">
                      {selectedIssue.status === 'in_progress' ? 'In Progress' : 
                       (selectedIssue.status.charAt(0).toUpperCase() + selectedIssue.status.slice(1))}
                    </span>
                  </div>
                  <button 
                    className="mt-2 text-xs text-primary-600 hover:text-primary-700"
                    onClick={() => setUpdatingStatus(true)}
                  >
                    Update status
                  </button>
                </div>
                
                {updatingStatus && (
                  <div className="mt-3 p-2 bg-white rounded border border-surface-200 animate-fade-in">
                    <div className="text-sm font-medium mb-2">Update Status</div>
                    <div className="space-y-2">
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdateStatus(selectedIssue.id, 'open')}
                      >
                        <AlertCircle className="h-4 w-4 text-warning-500" />
                        <span>Open</span>
                      </button>
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdateStatus(selectedIssue.id, 'in_progress')}
                      >
                        <Clock className="h-4 w-4 text-secondary-500" />
                        <span>In Progress</span>
                      </button>
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdateStatus(selectedIssue.id, 'resolved')}
                      >
                        <CheckCircle className="h-4 w-4 text-success-500" />
                        <span>Resolved</span>
                      </button>
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdateStatus(selectedIssue.id, 'closed')}
                      >
                        <XCircle className="h-4 w-4 text-surface-500" />
                        <span>Closed</span>
                      </button>
                    </div>
                    <div className="mt-2 text-right">
                      <button 
                        className="text-xs text-surface-500 hover:text-surface-700"
                        onClick={() => setUpdatingStatus(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                
                <div className="mt-4">
                  <span className="text-sm font-medium text-surface-700">Assigned To</span>
                  <div className="mt-1">
                    {selectedIssue.assignedTo ? (
                      <div className="flex items-center">
                        <div className="h-6 w-6 rounded-full bg-surface-200 flex items-center justify-center">
                          <span className="text-xs font-medium text-surface-600">
                            {selectedIssue.assignedTo.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="ml-2 font-medium">{selectedIssue.assignedTo}</span>
                      </div>
                    ) : (
                      <span className="text-surface-500">Unassigned</span>
                    )}
                    <button 
                      className="mt-2 text-xs text-primary-600 hover:text-primary-700"
                      onClick={() => setAssigningTo(true)}
                    >
                      {selectedIssue.assignedTo ? 'Reassign' : 'Assign'}
                    </button>
                  </div>
                </div>
                
                {assigningTo && (
                  <div className="mt-3 p-2 bg-white rounded border border-surface-200 animate-fade-in">
                    <div className="text-sm font-medium mb-2">Assign To Team Member</div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {team.map(member => (
                        <button 
                          key={member.id}
                          className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center justify-between text-sm"
                          onClick={() => handleAssignTo(selectedIssue.id, member.name)}
                          disabled={!member.available}
                        >
                          <div className="flex items-center">
                            <div className="h-6 w-6 rounded-full bg-surface-200 flex items-center justify-center">
                              <span className="text-xs font-medium text-surface-600">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="ml-2">
                              <div className="font-medium">{member.name}</div>
                              <div className="text-xs text-surface-500">{member.role}</div>
                            </div>
                          </div>
                          {!member.available && (
                            <span className="text-xs text-error-500">Unavailable</span>
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 text-right">
                      <button 
                        className="text-xs text-surface-500 hover:text-surface-700"
                        onClick={() => setAssigningTo(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                
                <div className="mt-4">
                  <span className="text-sm font-medium text-surface-700">Priority Level</span>
                  <div className="mt-1">
                    <span className={`badge ${getPriorityClass(selectedIssue.priority)}`}>
                      {selectedIssue.priority.charAt(0).toUpperCase() + selectedIssue.priority.slice(1)}
                    </span>
                    <button 
                      className="ml-2 text-xs text-primary-600 hover:text-primary-700"
                      onClick={() => setUpdatingPriority(true)}
                    >
                      Update
                    </button>
                  </div>
                </div>
                
                {updatingPriority && (
                  <div className="mt-3 p-2 bg-white rounded border border-surface-200 animate-fade-in">
                    <div className="text-sm font-medium mb-2">Update Priority</div>
                    <div className="space-y-2">
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdatePriority(selectedIssue.id, 'critical')}
                      >
                        <span className="badge badge-red">Critical</span>
                      </button>
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdatePriority(selectedIssue.id, 'high')}
                      >
                        <span className="badge badge-yellow">High</span>
                      </button>
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdatePriority(selectedIssue.id, 'medium')}
                      >
                        <span className="badge badge-blue">Medium</span>
                      </button>
                      <button 
                        className="w-full text-left p-1 rounded hover:bg-surface-100 flex items-center space-x-1 text-sm"
                        onClick={() => handleUpdatePriority(selectedIssue.id, 'low')}
                      >
                        <span className="badge badge-green">Low</span>
                      </button>
                    </div>
                    <div className="mt-2 text-right">
                      <button 
                        className="text-xs text-surface-500 hover:text-surface-700"
                        onClick={() => setUpdatingPriority(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-surface-700 mb-2">Description</h3>
              <div className="bg-surface-50 p-4 rounded-md">
                <p className="text-surface-800">{selectedIssue.description}</p>
              </div>
            </div>
            
            <div className="border-t border-surface-200 pt-4">
              <h3 className="text-sm font-medium text-surface-700 mb-2">Activity Timeline</h3>
              <div className="space-y-4">
                <div className="flex">
                  <div className="flex-shrink-0 mr-3">
                    <div className="h-8 w-8 rounded-full bg-surface-200 flex items-center justify-center">
                      <Users className="h-4 w-4 text-surface-500" />
                    </div>
                  </div>
                  <div className="flex-1 bg-surface-50 p-3 rounded-md">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-surface-900">Issue reported</p>
                      <p className="text-xs text-surface-500">
                        {new Date(selectedIssue.reportedAt).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-sm text-surface-700 mt-1">
                      {selectedIssue.reporter} submitted a new {selectedIssue.type} report.
                    </p>
                  </div>
                </div>
                
                {selectedIssue.updatedAt !== selectedIssue.reportedAt && (
                  <div className="flex">
                    <div className="flex-shrink-0 mr-3">
                      <div className="h-8 w-8 rounded-full bg-surface-200 flex items-center justify-center">
                        <Clock className="h-4 w-4 text-surface-500" />
                      </div>
                    </div>
                    <div className="flex-1 bg-surface-50 p-3 rounded-md">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-surface-900">Status updated</p>
                        <p className="text-xs text-surface-500">
                          {new Date(selectedIssue.updatedAt).toLocaleString()}
                        </p>
                      </div>
                      <p className="text-sm text-surface-700 mt-1">
                        Issue status changed to <span className="font-medium">{selectedIssue.status.replace('_', ' ')}</span>.
                        {selectedIssue.assignedTo && ` Assigned to ${selectedIssue.assignedTo}.`}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="border-t border-surface-200 pt-4">
              <div className="flex justify-between">
                <button className="btn btn-outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Add Comment
                </button>
                
                <div className="space-x-3">
                  {selectedIssue.status !== 'resolved' && selectedIssue.status !== 'closed' && (
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleUpdateStatus(selectedIssue.id, 'resolved')}
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Mark as Resolved
                    </button>
                  )}
                  
                  {selectedIssue.status !== 'closed' && (
                    <button 
                      className="btn btn-outline"
                      onClick={() => handleUpdateStatus(selectedIssue.id, 'closed')}
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Close Issue
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default IssueResolution;