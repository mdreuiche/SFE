import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  MoreHorizontal,
  Eye,
  Trash,
  Edit,
  Flag,
  MessageSquare
} from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import Modal from '../components/ui/Modal';

interface Content {
  id: number;
  title: string;
  type: 'announcement' | 'report' | 'discussion';
  author: string;
  location: string;
  status: 'approved' | 'pending' | 'rejected';
  postedAt: string;
  reportCount: number;
}

const mockContent: Content[] = [
  { 
    id: 1, 
    title: 'Community Clean-up Event', 
    type: 'announcement', 
    author: 'John Smith', 
    location: 'San Francisco', 
    status: 'approved', 
    postedAt: '2023-06-10T14:30:00', 
    reportCount: 0 
  },
  { 
    id: 2, 
    title: 'Abandoned Vehicle Report', 
    type: 'report', 
    author: 'Sarah Johnson', 
    location: 'Los Angeles', 
    status: 'pending', 
    postedAt: '2023-06-11T09:45:00', 
    reportCount: 1 
  },
  { 
    id: 3, 
    title: 'Recycling Program Discussion', 
    type: 'discussion', 
    author: 'Michael Chen', 
    location: 'Chicago', 
    status: 'approved', 
    postedAt: '2023-06-09T11:20:00', 
    reportCount: 0 
  },
  { 
    id: 4, 
    title: 'Noise Complaint', 
    type: 'report', 
    author: 'Emma Rodriguez', 
    location: 'New York', 
    status: 'rejected', 
    postedAt: '2023-06-08T16:15:00', 
    reportCount: 3 
  },
  { 
    id: 5, 
    title: 'Earth Day Celebration', 
    type: 'announcement', 
    author: 'David Kim', 
    location: 'Seattle', 
    status: 'approved', 
    postedAt: '2023-06-07T10:00:00', 
    reportCount: 0 
  },
  { 
    id: 6, 
    title: 'Illegal Dumping', 
    type: 'report', 
    author: 'Lisa Wang', 
    location: 'Boston', 
    status: 'pending', 
    postedAt: '2023-06-11T13:30:00', 
    reportCount: 2 
  },
  { 
    id: 7, 
    title: 'City Garden Initiative', 
    type: 'discussion', 
    author: 'Omar Patel', 
    location: 'Miami', 
    status: 'approved', 
    postedAt: '2023-06-06T15:45:00', 
    reportCount: 0 
  },
  { 
    id: 8, 
    title: 'Potential Water Contamination', 
    type: 'report', 
    author: 'Julia Martinez', 
    location: 'Denver', 
    status: 'pending', 
    postedAt: '2023-06-11T08:20:00', 
    reportCount: 5 
  },
];

const ContentModeration = () => {
  const [content, setContent] = useState<Content[]>(mockContent);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');

  const handleStatusChange = (contentId: number, newStatus: Content['status']) => {
    setContent(content.map(item => 
      item.id === contentId ? { ...item, status: newStatus } : item
    ));
  };

  const handleDelete = () => {
    if (selectedContent) {
      setContent(content.filter(item => item.id !== selectedContent.id));
      setShowDeleteModal(false);
      setSelectedContent(null);
    }
  };

  const filteredContent = currentFilter === 'all' 
    ? content 
    : content.filter(item => item.type === currentFilter || item.status === currentFilter);

  const contentColumns = [
    {
      key: 'title' as const,
      header: 'Content',
      render: (item: Content) => (
        <div className="flex items-start">
          <div className="flex-shrink-0">
            {item.type === 'announcement' && (
              <div className="h-8 w-8 rounded-md bg-primary-100 flex items-center justify-center">
                <FileText className="h-4 w-4 text-primary-600" />
              </div>
            )}
            {item.type === 'report' && (
              <div className="h-8 w-8 rounded-md bg-error-100 flex items-center justify-center">
                <Flag className="h-4 w-4 text-error-600" />
              </div>
            )}
            {item.type === 'discussion' && (
              <div className="h-8 w-8 rounded-md bg-secondary-100 flex items-center justify-center">
                <MessageSquare className="h-4 w-4 text-secondary-600" />
              </div>
            )}
          </div>
          <div className="ml-3">
            <p className="font-medium text-surface-900">{item.title}</p>
            <p className="text-xs text-surface-500">By {item.author} • {item.location}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'type' as const,
      header: 'Type',
      render: (item: Content) => {
        let badgeClass = '';
        
        switch (item.type) {
          case 'announcement':
            badgeClass = 'badge-blue';
            break;
          case 'report':
            badgeClass = 'badge-red';
            break;
          case 'discussion':
            badgeClass = 'badge-purple';
            break;
        }
        
        return (
          <span className={`badge ${badgeClass}`}>
            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
          </span>
        );
      },
    },
    {
      key: 'status' as const,
      header: 'Status',
      render: (item: Content) => {
        let statusElement;
        
        switch (item.status) {
          case 'approved':
            statusElement = (
              <span className="badge badge-green">
                <CheckCircle className="mr-1 h-3 w-3" />
                Approved
              </span>
            );
            break;
          case 'pending':
            statusElement = (
              <span className="badge badge-yellow">
                <AlertTriangle className="mr-1 h-3 w-3" />
                Pending
              </span>
            );
            break;
          case 'rejected':
            statusElement = (
              <span className="badge badge-red">
                <XCircle className="mr-1 h-3 w-3" />
                Rejected
              </span>
            );
            break;
        }
        
        return statusElement;
      },
    },
    {
      key: 'reportCount' as const,
      header: 'Reports',
      render: (item: Content) => {
        const count = item.reportCount;
        let badgeClass = 'badge-gray';
        
        if (count > 3) {
          badgeClass = 'badge-red';
        } else if (count > 0) {
          badgeClass = 'badge-yellow';
        }
        
        return count > 0 ? (
          <span className={`badge ${badgeClass}`}>
            {count} {count === 1 ? 'report' : 'reports'}
          </span>
        ) : (
          <span className="text-surface-500">None</span>
        );
      },
    },
    {
      key: 'postedAt' as const,
      header: 'Posted At',
      render: (item: Content) => {
        const date = new Date(item.postedAt);
        return date.toLocaleDateString('en-US', { 
          year: 'numeric', 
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
      width: 'w-24',
      render: (item: Content) => (
        <div className="flex items-center space-x-2">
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
                    setSelectedContent(item);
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
                    // Edit functionality would go here
                  }}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Content
                </button>
                <button 
                  className="flex w-full items-center px-4 py-2 text-sm text-error-600 hover:bg-surface-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedContent(item);
                    setShowDeleteModal(true);
                  }}
                >
                  <Trash className="mr-2 h-4 w-4" />
                  Delete Content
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
          <h1 className="text-2xl font-semibold">Content Moderation</h1>
          <p className="mt-1 text-sm text-surface-500">
            Monitor and manage platform content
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
              placeholder="Search content..."
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <div 
          className={`card p-6 cursor-pointer transition-all ${currentFilter === 'all' ? 'bg-primary-50 border-2 border-primary-500' : 'hover:bg-surface-50'}`}
          onClick={() => setCurrentFilter('all')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">{content.length}</p>
              <p className="text-sm text-surface-500">All Content</p>
            </div>
            <div className={`rounded-full p-3 ${currentFilter === 'all' ? 'bg-primary-100' : 'bg-surface-100'}`}>
              <FileText className={`h-6 w-6 ${currentFilter === 'all' ? 'text-primary-600' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
        
        <div 
          className={`card p-6 cursor-pointer transition-all ${currentFilter === 'announcement' ? 'bg-primary-50 border-2 border-primary-500' : 'hover:bg-surface-50'}`}
          onClick={() => setCurrentFilter('announcement')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {content.filter(item => item.type === 'announcement').length}
              </p>
              <p className="text-sm text-surface-500">Announcements</p>
            </div>
            <div className={`rounded-full p-3 ${currentFilter === 'announcement' ? 'bg-primary-100' : 'bg-surface-100'}`}>
              <FileText className={`h-6 w-6 ${currentFilter === 'announcement' ? 'text-primary-600' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
        
        <div 
          className={`card p-6 cursor-pointer transition-all ${currentFilter === 'report' ? 'bg-primary-50 border-2 border-primary-500' : 'hover:bg-surface-50'}`}
          onClick={() => setCurrentFilter('report')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {content.filter(item => item.type === 'report').length}
              </p>
              <p className="text-sm text-surface-500">Reports</p>
            </div>
            <div className={`rounded-full p-3 ${currentFilter === 'report' ? 'bg-primary-100' : 'bg-surface-100'}`}>
              <Flag className={`h-6 w-6 ${currentFilter === 'report' ? 'text-primary-600' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
        
        <div 
          className={`card p-6 cursor-pointer transition-all ${currentFilter === 'pending' ? 'bg-primary-50 border-2 border-primary-500' : 'hover:bg-surface-50'}`}
          onClick={() => setCurrentFilter('pending')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {content.filter(item => item.status === 'pending').length}
              </p>
              <p className="text-sm text-surface-500">Pending Review</p>
            </div>
            <div className={`rounded-full p-3 ${currentFilter === 'pending' ? 'bg-primary-100' : 'bg-surface-100'}`}>
              <AlertTriangle className={`h-6 w-6 ${currentFilter === 'pending' ? 'text-primary-600' : 'text-surface-500'}`} />
            </div>
          </div>
        </div>
      </div>

      <DataTable
        columns={contentColumns}
        data={filteredContent}
        keyExtractor={(item) => item.id}
        onRowClick={(item) => {
          setSelectedContent(item);
          setShowDetails(true);
        }}
        pagination={{
          currentPage,
          totalPages: Math.ceil(filteredContent.length / 8),
          onPageChange: setCurrentPage,
        }}
      />

      {/* Content Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="Content Details"
        size="lg"
      >
        {selectedContent && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-3">
                {selectedContent.type === 'announcement' && (
                  <div className="h-10 w-10 rounded-md bg-primary-100 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary-600" />
                  </div>
                )}
                {selectedContent.type === 'report' && (
                  <div className="h-10 w-10 rounded-md bg-error-100 flex items-center justify-center">
                    <Flag className="h-5 w-5 text-error-600" />
                  </div>
                )}
                {selectedContent.type === 'discussion' && (
                  <div className="h-10 w-10 rounded-md bg-secondary-100 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-secondary-600" />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-medium">{selectedContent.title}</h3>
                  <p className="text-surface-500">
                    Posted by {selectedContent.author} in {selectedContent.location}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-surface-500">Status</p>
                <p className="text-surface-900 capitalize">
                  {selectedContent.status}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-surface-500">Type</p>
                <p className="text-surface-900 capitalize">{selectedContent.type}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-surface-500">Posted At</p>
                <p className="text-surface-900">
                  {new Date(selectedContent.postedAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-surface-500">Reports</p>
                <p className="text-surface-900">
                  {selectedContent.reportCount} {selectedContent.reportCount === 1 ? 'report' : 'reports'}
                </p>
              </div>
            </div>
            
            <div className="border-t border-surface-200 pt-4">
              <p className="text-sm font-medium text-surface-500 mb-2">Content Preview</p>
              <div className="bg-surface-50 p-4 rounded-md">
                <p className="text-surface-900">
                  {selectedContent.type === 'announcement' && 
                    "This is a community announcement about an upcoming event or initiative. The full content would be displayed here for review."}
                  {selectedContent.type === 'report' && 
                    "This is a report submitted by a user about an environmental issue or concern. The full details including location, description, and any attached media would be displayed here."}
                  {selectedContent.type === 'discussion' && 
                    "This is a discussion thread started by a user about an environmental topic. The full conversation including all comments would be displayed here for moderation."}
                </p>
              </div>
            </div>
            
            {selectedContent.reportCount > 0 && (
              <div className="border-t border-surface-200 pt-4">
                <p className="text-sm font-medium text-surface-500 mb-2">Report Details</p>
                <div className="bg-surface-50 p-4 rounded-md">
                  <div className="space-y-3">
                    {Array.from({ length: selectedContent.reportCount }).map((_, index) => (
                      <div key={index} className="border-b border-surface-200 pb-3 last:border-b-0 last:pb-0">
                        <p className="text-sm font-medium text-surface-900">
                          Report #{index + 1} from User {Math.floor(Math.random() * 10000)}
                        </p>
                        <p className="text-sm text-surface-700">
                          Reason: {['Inappropriate content', 'Misinformation', 'Spam', 'Harassment', 'Other'][Math.floor(Math.random() * 5)]}
                        </p>
                        <p className="text-xs text-surface-500">
                          Reported {Math.floor(Math.random() * 24)} hours ago
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-surface-500">Moderation Actions</p>
              <div className="flex space-x-2">
                <button 
                  className="btn btn-primary"
                  onClick={() => handleStatusChange(selectedContent.id, 'approved')}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => handleStatusChange(selectedContent.id, 'pending')}
                >
                  <AlertTriangle className="mr-2 h-4 w-4 text-warning-600" />
                  Mark as Pending
                </button>
                <button 
                  className="btn btn-danger"
                  onClick={() => handleStatusChange(selectedContent.id, 'rejected')}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Content"
        size="sm"
        footer={
          <div className="flex justify-end space-x-3">
            <button 
              className="btn btn-outline" 
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </button>
            <button 
              className="btn btn-danger"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        }
      >
        {selectedContent && (
          <div>
            <p className="text-surface-600">
              Are you sure you want to delete the content <span className="font-medium">"{selectedContent.title}"</span>? This action cannot be undone.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ContentModeration;