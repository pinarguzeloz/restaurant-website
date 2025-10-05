import React, { useState } from 'react';
import { Search, Edit, Trash, PlusCircle } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { MenuItem, Category } from '../../types';
import { menuItems, categories } from '../../data/menuData';

const MenuManagement: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>(menuItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  
  // New item/edit item form state
  const [formData, setFormData] = useState<Partial<MenuItem>>({
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    available: true,
    popular: false
  });
  
  // Filter items
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  // Handle input change for form
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: target.checked
      }));
    } else if (name === 'price') {
      setFormData(prev => ({
        ...prev,
        [name]: parseFloat(value) || 0
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };
  
  // Open edit modal for an item
  const handleEditItem = (item: MenuItem) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      available: item.available,
      popular: item.popular
    });
    setIsEditModalOpen(true);
  };
  
  // Open delete confirmation for an item
  const handleDeleteItem = (item: MenuItem) => {
    setSelectedItem(item);
    setIsDeleteModalOpen(true);
  };
  
  // Save new or edited item
  const handleSaveItem = () => {
    if (isEditModalOpen && selectedItem) {
      // Update existing item
      const updatedItems = items.map(item => 
        item.id === selectedItem.id ? { ...item, ...formData } : item
      );
      setItems(updatedItems);
      setIsEditModalOpen(false);
    } else {
      // Add new item
      const newItem: MenuItem = {
        id: `item${items.length + 1}`,
        name: formData.name || '',
        description: formData.description || '',
        price: formData.price || 0,
        image: formData.image || '',
        category: formData.category || '',
        available: formData.available !== undefined ? formData.available : true,
        popular: formData.popular || false
      };
      setItems([...items, newItem]);
      setIsAddModalOpen(false);
    }
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: '',
      image: '',
      available: true,
      popular: false
    });
    setSelectedItem(null);
  };
  
  // Confirm delete item
  const handleConfirmDelete = () => {
    if (selectedItem) {
      const updatedItems = items.filter(item => item.id !== selectedItem.id);
      setItems(updatedItems);
      setIsDeleteModalOpen(false);
      setSelectedItem(null);
    }
  };
  
  // Reset form and open add modal
  const handleAddNewItem = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: '',
      image: '',
      available: true,
      popular: false
    });
    setIsAddModalOpen(true);
  };

  // Item form for both add and edit modals
  const renderItemForm = () => (
    <>
      <div className="space-y-4">
        <Input
          label="Item Name"
          name="name"
          value={formData.name || ''}
          onChange={handleInputChange}
          required
        />
        
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description || ''}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            rows={3}
            required
          />
        </div>
        
        <Input
          label="Price ($)"
          name="price"
          type="number"
          step="0.01"
          min="0"
          value={formData.price?.toString() || '0'}
          onChange={handleInputChange}
          required
        />
        
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            name="category"
            value={formData.category || ''}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          >
            <option value="" disabled>Select a category</option>
            {categories.map(category => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        
        <Input
          label="Image URL"
          name="image"
          value={formData.image || ''}
          onChange={handleInputChange}
          required
        />
        
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            name="available"
            id="available"
            checked={formData.available}
            onChange={e => setFormData(prev => ({ ...prev, available: e.target.checked }))}
            className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
          />
          <label htmlFor="available" className="ml-2 block text-sm text-gray-700">
            Available
          </label>
        </div>
        
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            name="popular"
            id="popular"
            checked={formData.popular}
            onChange={e => setFormData(prev => ({ ...prev, popular: e.target.checked }))}
            className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
          />
          <label htmlFor="popular" className="ml-2 block text-sm text-gray-700">
            Mark as Popular
          </label>
        </div>
      </div>
      
      <div className="mt-6 flex justify-end space-x-3">
        <Button
          variant="outline"
          onClick={() => {
            setIsAddModalOpen(false);
            setIsEditModalOpen(false);
          }}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSaveItem}
        >
          {isEditModalOpen ? 'Update Item' : 'Add Item'}
        </Button>
      </div>
    </>
  );

  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Menu Management</h2>
          <Button
            variant="primary"
            size="sm"
            icon={<PlusCircle size={16} />}
            onClick={handleAddNewItem}
          >
            Add New Item
          </Button>
        </div>
      </CardHeader>
      <CardBody>
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
          <div className="relative md:w-1/3">
            <input
              type="text"
              placeholder="Search items..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        
        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Popular
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredItems.map((item) => (
                <tr key={item.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <img className="h-10 w-10 rounded-full object-cover" src={item.image} alt={item.name} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{item.category}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${item.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {item.available ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.popular ? 'Yes' : 'No'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Edit size={16} />}
                      className="mr-2"
                      onClick={() => handleEditItem(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Trash size={16} />}
                      className="text-red-600"
                      onClick={() => handleDeleteItem(item)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-6">
              <p className="text-gray-500">No items found</p>
            </div>
          )}
        </div>
      </CardBody>
      
      {/* Add Item Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Menu Item"
        size="lg"
      >
        {renderItemForm()}
      </Modal>
      
      {/* Edit Item Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Menu Item"
        size="lg"
      >
        {renderItemForm()}
      </Modal>
      
      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <div className="p-4">
          <p className="mb-4">Are you sure you want to delete <strong>{selectedItem?.name}</strong>?</p>
          <p className="text-gray-600 mb-6">This action cannot be undone.</p>
          
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleConfirmDelete}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </Card>
  );
};

export default MenuManagement;