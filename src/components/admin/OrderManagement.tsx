import React, { useState } from 'react';
import { Search, Check, X, Eye } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { Order } from '../../types';
import { orders, updateOrderStatus } from '../../data/ordersData';

const OrderManagement: React.FC = () => {
  const [orderList, setOrderList] = useState<Order[]>(orders);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<Order['status'] | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  
  // Filter orders
  const filteredOrders = orderList.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  
  // Handle order status update
  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    const updatedOrder = updateOrderStatus(orderId, newStatus);
    if (updatedOrder) {
      setOrderList(prev => 
        prev.map(order => 
          order.id === orderId ? updatedOrder : order
        )
      );
      
      // Update selected order if it's currently being viewed
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(updatedOrder);
      }
    }
  };
  
  // View order details
  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsViewModalOpen(true);
  };
  
  // Format date
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString();
  };
  
  // Get status badge color
  const getStatusBadgeColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'preparing':
        return 'bg-purple-100 text-purple-800';
      case 'ready':
        return 'bg-indigo-100 text-indigo-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <h2 className="text-xl font-bold">Order Management</h2>
      </CardHeader>
      <CardBody>
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
          <div className="relative md:w-1/3">
            <input
              type="text"
              placeholder="Search by order ID..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Order['status'] | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        
        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(order.orderDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {order.items.length} items
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Eye size={16} />}
                      className="mr-2"
                      onClick={() => handleViewOrder(order)}
                    >
                      View
                    </Button>
                    {order.status === 'pending' && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Check size={16} />}
                          className="text-green-600 mr-2"
                          onClick={() => handleUpdateStatus(order.id, 'confirmed')}
                        >
                          Confirm
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<X size={16} />}
                          className="text-red-600"
                          onClick={() => handleUpdateStatus(order.id, 'cancelled')}
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                    {order.status === 'confirmed' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-purple-600"
                        onClick={() => handleUpdateStatus(order.id, 'preparing')}
                      >
                        Start Preparing
                      </Button>
                    )}
                    {order.status === 'preparing' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-indigo-600"
                        onClick={() => handleUpdateStatus(order.id, 'ready')}
                      >
                        Mark Ready
                      </Button>
                    )}
                    {order.status === 'ready' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-green-600"
                        onClick={() => handleUpdateStatus(order.id, 'delivered')}
                      >
                        Mark Delivered
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredOrders.length === 0 && (
            <div className="text-center py-6">
              <p className="text-gray-500">No orders found</p>
            </div>
          )}
        </div>
      </CardBody>
      
      {/* View Order Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Order Details"
        size="lg"
      >
        {selectedOrder && (
          <div className="p-4">
            <div className="flex justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium">Order #{selectedOrder.id}</h3>
                <p className="text-gray-600">{formatDate(selectedOrder.orderDate)}</p>
              </div>
              <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${getStatusBadgeColor(selectedOrder.status)}`}>
                {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
              </span>
            </div>
            
            <div className="border-t border-b py-4 mb-4">
              <h4 className="font-medium mb-2">Items</h4>
              <div className="space-y-3">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <div className="flex">
                      <span className="mr-2">{item.quantity}x</span>
                      <div>
                        <p>{item.menuItem.name}</p>
                        {item.selectedOptions && Object.entries(item.selectedOptions).length > 0 && (
                          <ul className="text-sm text-gray-600 ml-4">
                            {Object.entries(item.selectedOptions).map(([option, choice]) => (
                              <li key={option}>{option}: {choice}</li>
                            ))}
                          </ul>
                        )}
                        {item.specialInstructions && (
                          <p className="text-sm text-gray-600 italic ml-4">
                            Note: {item.specialInstructions}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="font-medium">${(item.menuItem.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <h4 className="font-medium mb-2">Customer Information</h4>
              <p><strong>User ID:</strong> {selectedOrder.userId}</p>
              <p><strong>Delivery Address:</strong> {selectedOrder.deliveryAddress || 'N/A'}</p>
              <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}</p>
              {selectedOrder.specialInstructions && (
                <p><strong>Special Instructions:</strong> {selectedOrder.specialInstructions}</p>
              )}
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between mb-1">
                <p>Subtotal</p>
                <p>${selectedOrder.totalAmount.toFixed(2)}</p>
              </div>
              <div className="flex justify-between mb-1">
                <p>Tax (8%)</p>
                <p>${(selectedOrder.totalAmount * 0.08).toFixed(2)}</p>
              </div>
              <div className="flex justify-between mb-3">
                <p>Delivery Fee</p>
                <p>${selectedOrder.totalAmount > 50 ? '0.00' : '5.99'}</p>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <p>Total</p>
                <p>${(selectedOrder.totalAmount + (selectedOrder.totalAmount * 0.08) + (selectedOrder.totalAmount > 50 ? 0 : 5.99)).toFixed(2)}</p>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setIsViewModalOpen(false)}
              >
                Close
              </Button>
              
              {selectedOrder.status === 'pending' && (
                <div className="flex space-x-2">
                  <Button
                    variant="success"
                    onClick={() => {
                      handleUpdateStatus(selectedOrder.id, 'confirmed');
                    }}
                  >
                    Confirm Order
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => {
                      handleUpdateStatus(selectedOrder.id, 'cancelled');
                    }}
                  >
                    Cancel Order
                  </Button>
                </div>
              )}
              
              {selectedOrder.status === 'confirmed' && (
                <Button
                  variant="primary"
                  onClick={() => {
                    handleUpdateStatus(selectedOrder.id, 'preparing');
                  }}
                >
                  Start Preparing
                </Button>
              )}
              
              {selectedOrder.status === 'preparing' && (
                <Button
                  variant="primary"
                  onClick={() => {
                    handleUpdateStatus(selectedOrder.id, 'ready');
                  }}
                >
                  Mark as Ready
                </Button>
              )}
              
              {selectedOrder.status === 'ready' && (
                <Button
                  variant="success"
                  onClick={() => {
                    handleUpdateStatus(selectedOrder.id, 'delivered');
                  }}
                >
                  Mark as Delivered
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </Card>
  );
};

export default OrderManagement;