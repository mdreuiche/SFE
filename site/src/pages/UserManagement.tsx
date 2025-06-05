import React, { useState } from 'react';
import { 
  Users, 
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  MoreHorizontal,
  Trash,
  Edit,
  Eye,
  UserPlus
} from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import Modal from '../components/ui/Modal';

interface User {
  id: number;
  name: string;
  email: string;
  location: string;
  status: 'active' | 'pending' | 'suspended';
  joinDate: string;
}

const mockUsers: User[] = [
  { id: 1, name: 'John Smith', email: 'john@example.com', location: 'San Francisco', status: 'active', joinDate: '2023-05-12' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', location: 'Los Angeles', status: 'pending', joinDate: '2023-06-02' },
  { id: 3, name: 'Michael Chen', email: 'michael@example.com', location: 'Chicago', status: 'active', joinDate: '2023-04-23' },
  { id: 4, name: 'Emma Rodriguez', email: 'emma@example.com', location: 'New York', status: 'active', joinDate: '2023-05-18' },
  { id: 5, name: 'David Kim', email: 'david@example.com', location: 'Seattle', status: 'suspended', joinDate: '2023-03-15' },
  { id: 6, name: 'Lisa Wang', email: 'lisa@example.com', location: 'Boston', status: 'pending', joinDate: '2023-06-10' },
  { id: 7, name: 'Omar Patel', email: 'omar@example.com', location: 'Miami', status: 'active', joinDate: '2023-04-05' },
  { id: 8, name: 'Julia Martinez', email: 'julia@example.com', location: 'Denver', status: 'active', joinDate: '2023-05-20' },
];

const UserManagement = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const handleStatusChange = (userId: number, newStatus: User['status']) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const handleDelete = () => {
    if (selectedUser) {
      setUsers(users.filter(user => user.id !== selectedUser.id));
      setShowDeleteModal(false);
      setSelectedUser(null);
    }
  };

  const userColumns = [
    {
      key: 'name' as const,
      header: 'Name',
      render: (user: User) => (
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-surface-200 flex items-center justify-center">
            <span className="text-xs font-medium text-surface-600">
              {user.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="ml-3">
            <p className="font-medium text-surface-900">{user.name}</p>
            <p className="text-xs text-surface-500">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'location' as const,
      header: 'Location',
    },
    {
      key: 'status' as const,
      header: 'Status',
      render: (user: User) => {
        let statusElement;
        
        switch (user.status) {
          case 'active':
            statusElement = (
              <span className="badge badge-green">
                <CheckCircle className="mr-1 h-3 w-3" />
                Active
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
          case 'suspended':
            statusElement = (
              <span className="badge badge-red">
                <XCircle className="mr-1 h-3 w-3" />
                Suspended
              </span>
            );
            break;
        }
        
        return statusElement;
      },
    },
    {
      key: 'joinDate' as const,
      header: 'Join Date',
      render: (user: User) => {
        const date = new Date(user.joinDate);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      },
    },
    {
      key: 'actions' as const,
      header: 'Actions',
      width: 'w-24',
      render: (user: User) => (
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
                    setSelectedUser(user);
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
                    setSelectedUser(user);
                    setShowEditModal(true);
                  }}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit User
                </button>
                <button 
                  className="flex w-full items-center px-4 py-2 text-sm text-error-600 hover:bg-surface-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedUser(user);
                    setShowDeleteModal(true);
                  }}
                >
                  <Trash className="mr-2 h-4 w-4" />
                  Delete User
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
          <h1 className="text-2xl font-semibold">User Management</h1>
          <p className="mt-1 text-sm text-surface-500">
            Verify and moderate user profiles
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
              placeholder="Search users..."
            />
          </div>
          <button className="btn btn-primary">
            <UserPlus className="mr-2 h-4 w-4" />
            Add User
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">{users.length}</p>
              <p className="text-sm text-surface-500">Total Users</p>
            </div>
            <div className="rounded-full bg-secondary-100 p-3">
              <Users className="h-6 w-6 text-secondary-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {users.filter(u => u.status === 'active').length}
              </p>
              <p className="text-sm text-surface-500">Active Users</p>
            </div>
            <div className="rounded-full bg-success-100 p-3">
              <CheckCircle className="h-6 w-6 text-success-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {users.filter(u => u.status === 'pending').length}
              </p>
              <p className="text-sm text-surface-500">Pending Verification</p>
            </div>
            <div className="rounded-full bg-warning-100 p-3">
              <AlertTriangle className="h-6 w-6 text-warning-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">
                {users.filter(u => u.status === 'suspended').length}
              </p>
              <p className="text-sm text-surface-500">Suspended Users</p>
            </div>
            <div className="rounded-full bg-error-100 p-3">
              <XCircle className="h-6 w-6 text-error-600" />
            </div>
          </div>
        </div>
      </div>

      <DataTable
        columns={userColumns}
        data={users}
        keyExtractor={(user) => user.id}
        onRowClick={(user) => {
          setSelectedUser(user);
          setShowDetails(true);
        }}
        pagination={{
          currentPage,
          totalPages: Math.ceil(users.length / 8),
          onPageChange: setCurrentPage,
        }}
      />

      {/* User Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="User Details"
        size="md"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 rounded-full bg-surface-200 flex items-center justify-center">
                <span className="text-lg font-medium text-surface-600">
                  {selectedUser.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-medium">{selectedUser.name}</h3>
              <p className="text-surface-500">{selectedUser.email}</p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-surface-500">Status</p>
                <p className="text-surface-900">
                  {selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-surface-500">Location</p>
                <p className="text-surface-900">{selectedUser.location}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-surface-500">Join Date</p>
                <p className="text-surface-900">
                  {new Date(selectedUser.joinDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-surface-500">User ID</p>
                <p className="text-surface-900">{selectedUser.id}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-surface-500">Change Status</p>
              <div className="flex space-x-2">
                <button 
                  className="btn btn-outline"
                  onClick={() => handleStatusChange(selectedUser.id, 'active')}
                >
                  <CheckCircle className="mr-2 h-4 w-4 text-success-600" />
                  Activate
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => handleStatusChange(selectedUser.id, 'pending')}
                >
                  <AlertTriangle className="mr-2 h-4 w-4 text-warning-600" />
                  Set Pending
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => handleStatusChange(selectedUser.id, 'suspended')}
                >
                  <XCircle className="mr-2 h-4 w-4 text-error-600" />
                  Suspend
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
        title="Delete User"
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
        {selectedUser && (
          <div>
            <p className="text-surface-600">
              Are you sure you want to delete the user <span className="font-medium">{selectedUser.name}</span>? This action cannot be undone.
            </p>
          </div>
        )}
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit User"
        size="md"
        footer={
          <div className="flex justify-end space-x-3">
            <button 
              className="btn btn-outline" 
              onClick={() => setShowEditModal(false)}
            >
              Cancel
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => setShowEditModal(false)}
            >
              Save Changes
            </button>
          </div>
        }
      >
        {selectedUser && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Name</label>
              <input
                type="text"
                className="input"
                defaultValue={selectedUser.name}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Email</label>
              <input
                type="email"
                className="input"
                defaultValue={selectedUser.email}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Location</label>
              <input
                type="text"
                className="input"
                defaultValue={selectedUser.location}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Status</label>
              <select className="select" defaultValue={selectedUser.status}>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default UserManagement;