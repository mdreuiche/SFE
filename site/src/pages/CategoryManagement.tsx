import { useState } from 'react';
import { 
  FolderTree, 
  Plus, 
  Search, 
  Edit,
  Trash,
  FolderPlus,
  FolderMinus
} from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import Modal from '../components/ui/Modal';

interface Category {
  id: number;
  name: string;
  city: string;
  description: string;
  itemCount: number;
  createdAt: string;
  parent?: string;
}

const mockCategories: Category[] = [
  { 
    id: 1, 
    name: 'Environmental Issues', 
    city: 'San Francisco', 
    description: 'Reports and discussions about environmental concerns', 
    itemCount: 156, 
    createdAt: '2023-01-15' 
  },
  { 
    id: 2, 
    name: 'Community Events', 
    city: 'San Francisco', 
    description: 'Local community gatherings and initiatives', 
    itemCount: 98, 
    createdAt: '2023-01-20' 
  },
  { 
    id: 3, 
    name: 'Recycling', 
    city: 'San Francisco', 
    description: 'Recycling programs and drop-off locations', 
    itemCount: 75, 
    createdAt: '2023-02-01',
    parent: 'Environmental Issues'
  },
  { 
    id: 4, 
    name: 'Public Safety', 
    city: 'Los Angeles', 
    description: 'Safety concerns and emergency notifications', 
    itemCount: 120, 
    createdAt: '2023-01-10' 
  },
  { 
    id: 5, 
    name: 'Transportation', 
    city: 'New York', 
    description: 'Public transit and traffic information', 
    itemCount: 87, 
    createdAt: '2023-01-25' 
  },
  { 
    id: 6, 
    name: 'Water Conservation', 
    city: 'Los Angeles', 
    description: 'Water saving tips and drought updates', 
    itemCount: 63, 
    createdAt: '2023-02-05',
    parent: 'Environmental Issues'
  },
  { 
    id: 7, 
    name: 'Biggs Watch', 
    city: 'Los Angeles', 
    description: 'Tracking and reporting Biggs incidents', 
    itemCount: 42, 
    createdAt: '2023-02-10',
    parent: 'Public Safety'
  },
  { 
    id: 8, 
    name: 'Community Gardens', 
    city: 'Chicago', 
    description: 'Local garden initiatives and resources', 
    itemCount: 35, 
    createdAt: '2023-02-15' 
  },
];

const cities = ['All Cities', 'San Francisco', 'Los Angeles', 'New York', 'Chicago', 'Seattle', 'Boston', 'Miami', 'Denver'];

const CategoryManagement = () => {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newCategory, setNewCategory] = useState<Partial<Category>>({
    name: '',
    city: '',
    description: '',
    parent: '',
  });

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.city) {
      const newId = Math.max(...categories.map(c => c.id)) + 1;
      const newCategoryEntry: Category = {
        id: newId,
        name: newCategory.name,
        city: newCategory.city,
        description: newCategory.description || '',
        itemCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
        parent: newCategory.parent,
      };
      
      setCategories([...categories, newCategoryEntry]);
      setShowAddModal(false);
      setNewCategory({
        name: '',
        city: '',
        description: '',
        parent: '',
      });
    }
  };

  const handleEditCategory = () => {
    if (selectedCategory && selectedCategory.name && selectedCategory.city) {
      setCategories(categories.map(cat => 
        cat.id === selectedCategory.id ? selectedCategory : cat
      ));
      setShowEditModal(false);
    }
  };

  const handleDeleteCategory = () => {
    if (selectedCategory) {
      setCategories(categories.filter(cat => cat.id !== selectedCategory.id));
      setShowDeleteModal(false);
      setSelectedCategory(null);
    }
  };

  const filteredCategories = categories.filter(cat => {
    const matchesCity = selectedCity === 'All Cities' || cat.city === selectedCity;
    const matchesSearch = searchTerm === '' || 
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCity && matchesSearch;
  });

  const parentCategories = categories.filter(cat => !cat.parent);

  const categoryColumns = [
    {
      key: 'name' as const,
      header: 'Category',
      render: (category: Category) => (
        <div className="flex items-center">
          {category.parent ? (
            <FolderMinus className="mr-2 h-5 w-5 text-surface-400" />
          ) : (
            <FolderPlus className="mr-2 h-5 w-5 text-primary-500" />
          )}
          <div>
            <p className="font-medium text-surface-900">{category.name}</p>
            {category.parent && (
              <p className="text-xs text-surface-500">Sub-category of {category.parent}</p>
            )}
          </div>
        </div>
      ),
    },
    {
      key: 'city' as const,
      header: 'City',
      render: (category: Category) => (
        <span className="badge badge-blue">{category.city}</span>
      ),
    },
    {
      key: 'description' as const,
      header: 'Description',
      render: (category: Category) => (
        <p className="truncate max-w-xs">{category.description}</p>
      ),
    },
    {
      key: 'itemCount' as const,
      header: 'Items',
      render: (category: Category) => (
        <span className="font-medium">{category.itemCount}</span>
      ),
    },
    {
      key: 'createdAt' as const,
      header: 'Created',
      render: (category: Category) => {
        const date = new Date(category.createdAt);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      },
    },
    {
      key: 'actions' as const,
      header: 'Actions',
      width: 'w-24',
      render: (category: Category) => (
        <div className="flex items-center space-x-2">
          <button 
            className="text-surface-500 hover:text-surface-700"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCategory(category);
              setShowEditModal(true);
            }}
          >
            <Edit className="h-4 w-4" />
          </button>
          <button 
            className="text-error-500 hover:text-error-700"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCategory(category);
              setShowDeleteModal(true);
            }}
          >
            <Trash className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Category Management</h1>
          <p className="mt-1 text-sm text-surface-500">
            Organize and manage city-specific categories
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button 
            className="btn btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </button>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="relative max-w-xs w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-surface-400" />
            </div>
            <input
              type="search"
              className="input pl-10"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Filter by City</label>
              <select 
                className="select"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">{categories.length}</p>
              <p className="text-sm text-surface-500">Total Categories</p>
            </div>
            <div className="rounded-full bg-primary-100 p-3">
              <FolderTree className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">{parentCategories.length}</p>
              <p className="text-sm text-surface-500">Main Categories</p>
            </div>
            <div className="rounded-full bg-secondary-100 p-3">
              <FolderPlus className="h-6 w-6 text-secondary-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-semibold">{categories.length - parentCategories.length}</p>
              <p className="text-sm text-surface-500">Sub-Categories</p>
            </div>
            <div className="rounded-full bg-accent-100 p-3">
              <FolderMinus className="h-6 w-6 text-accent-600" />
            </div>
          </div>
        </div>
      </div>

      <DataTable
        columns={categoryColumns}
        data={filteredCategories}
        keyExtractor={(category) => category.id}
        pagination={{
          currentPage,
          totalPages: Math.ceil(filteredCategories.length / 8),
          onPageChange: setCurrentPage,
        }}
      />

      {/* Add Category Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Category"
        size="md"
        footer={
          <div className="flex justify-end space-x-3">
            <button 
              className="btn btn-outline" 
              onClick={() => setShowAddModal(false)}
            >
              Cancel
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleAddCategory}
              disabled={!newCategory.name || !newCategory.city}
            >
              Add Category
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Category Name *</label>
            <input
              type="text"
              className="input"
              value={newCategory.name}
              onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
              placeholder="e.g., Environmental Issues"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">City *</label>
            <select 
              className="select"
              value={newCategory.city}
              onChange={(e) => setNewCategory({...newCategory, city: e.target.value})}
            >
              <option value="">Select a city</option>
              {cities.filter(city => city !== 'All Cities').map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Parent Category (Optional)</label>
            <select 
              className="select"
              value={newCategory.parent || ''}
              onChange={(e) => setNewCategory({...newCategory, parent: e.target.value || undefined})}
            >
              <option value="">None (Top-level category)</option>
              {parentCategories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Description</label>
            <textarea
              className="input h-24"
              value={newCategory.description}
              onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
              placeholder="Brief description of the category"
            />
          </div>
        </div>
      </Modal>

      {/* Edit Category Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Category"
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
              onClick={handleEditCategory}
              disabled={!selectedCategory?.name || !selectedCategory?.city}
            >
              Save Changes
            </button>
          </div>
        }
      >
        {selectedCategory && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Category Name *</label>
              <input
                type="text"
                className="input"
                value={selectedCategory.name}
                onChange={(e) => setSelectedCategory({...selectedCategory, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">City *</label>
              <select 
                className="select"
                value={selectedCategory.city}
                onChange={(e) => setSelectedCategory({...selectedCategory, city: e.target.value})}
              >
                {cities.filter(city => city !== 'All Cities').map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Parent Category (Optional)</label>
              <select 
                className="select"
                value={selectedCategory.parent || ''}
                onChange={(e) => setSelectedCategory({
                  ...selectedCategory, 
                  parent: e.target.value || undefined
                })}
              >
                <option value="">None (Top-level category)</option>
                {parentCategories
                  .filter(cat => cat.id !== selectedCategory.id)
                  .map((cat) => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))
                }
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1">Description</label>
              <textarea
                className="input h-24"
                value={selectedCategory.description}
                onChange={(e) => setSelectedCategory({...selectedCategory, description: e.target.value})}
              />
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Category"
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
              onClick={handleDeleteCategory}
            >
              Delete
            </button>
          </div>
        }
      >
        {selectedCategory && (
          <div>
            <p className="text-surface-600">
              Are you sure you want to delete the category <span className="font-medium">"{selectedCategory.name}"</span>? This action cannot be undone and will remove all associated content.
            </p>
            {categories.some(cat => cat.parent === selectedCategory.name) && (
              <div className="mt-4 bg-warning-50 text-warning-800 p-3 rounded-md">
                <p className="text-sm font-medium">Warning: This category has sub-categories</p>
                <p className="text-sm">Deleting this category will also delete all of its sub-categories.</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CategoryManagement;