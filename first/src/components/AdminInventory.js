import React, { useState, useEffect } from 'react';

function AdminInventory({ inventory, setInventory }) {
  const [newItem, setNewItem] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [editingItem, setEditingItem] = useState(null);
  const [editName, setEditName] = useState('');
  const [editQuantity, setEditQuantity] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Use environment variable or fallback to localhost:3001
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

  // Fetch inventory on component mount
  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await fetch(`${API_URL}/api/inventory`);
      const data = await res.json();
      if (res.ok) {
        setInventory(data);
      }
    } catch (error) {
      console.error('Error fetching inventory:', error);
    }
  };

  // Add new item
  const addInventory = async () => {
    if (!newItem.trim() || quantity <= 0) {
      alert('Please enter a valid item name and quantity');
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/inventory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          item: newItem.trim(), 
          quantity: Number(quantity) 
        }),
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        await fetchInventory();
        setNewItem('');
        setQuantity(0);
        alert('Item added successfully!');
      } else {
        alert('Failed to add item: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Add inventory error:', error);
      alert('Failed to add item. Is the backend server running?');
    } finally {
      setLoading(false);
    }
  };

  // Delete item
  const deleteItem = async (itemId, itemName) => {
    if (!window.confirm(`Are you sure you want to delete "${itemName}"?`)) {
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/inventory/${itemId}`, {
        method: 'DELETE',
      });
      
      if (res.ok) {
        setInventory(prev => prev.filter(i => i.id !== itemId));
        alert('Item deleted successfully!');
      } else {
        const data = await res.json();
        alert('Failed to delete item: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Delete item error:', error);
      alert('Failed to delete item');
    } finally {
      setLoading(false);
    }
  };

  // Start editing an item
  const startEdit = (item) => {
    setEditingItem(item);
    setEditName(item.item);
    setEditQuantity(item.quantity);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingItem(null);
    setEditName('');
    setEditQuantity('');
  };

  // Save edited item
  const saveEdit = async () => {
    if (!editName.trim() || editQuantity <= 0) {
      alert('Please enter valid name and quantity');
      return;
    }
    
    setLoading(true);
    try {
      // Update name if changed
      if (editName !== editingItem.item) {
        const nameRes = await fetch(`${API_URL}/api/inventory/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ item: editName.trim() }),
        });
        
        if (!nameRes.ok) {
          alert('Failed to update item name');
          setLoading(false);
          return;
        }
      }
      
      // Update quantity if changed
      if (Number(editQuantity) !== editingItem.quantity) {
        const qtyRes = await fetch(`${API_URL}/api/inventory/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ quantity: Number(editQuantity) }),
        });
        
        if (!qtyRes.ok) {
          alert('Failed to update quantity');
          setLoading(false);
          return;
        }
      }
      
      await fetchInventory();
      cancelEdit();
      alert('Item updated successfully!');
    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>Inventory Management</h2>
      
      {/* Add Item Form */}
      <div style={{ 
        border: '1px solid #ddd', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px',
        backgroundColor: '#f9f9f9'
      }}>
        <h3>Add New Item</h3>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Item name" 
            value={newItem} 
            onChange={(e) => setNewItem(e.target.value)} 
            style={{ padding: '8px', flex: 2 }}
            disabled={loading}
          />
          <input 
            type="number" 
            placeholder="Quantity" 
            value={quantity} 
            onChange={(e) => setQuantity(Number(e.target.value))}
            style={{ padding: '8px', width: '100px' }}
            disabled={loading}
          />
          <button 
            onClick={addInventory}
            disabled={loading}
            style={{
              padding: '8px 16px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Adding...' : 'Add to Inventory'}
          </button>
        </div>
      </div>
      
      {/* Inventory List */}
      <div>
        <h3>Current Inventory</h3>
        {inventory.length === 0 ? (
          <p>No items in inventory. Add some items above.</p>
        ) : (
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#f2f2f2' }}>
                <tr>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Item Name</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Quantity</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
                    {editingItem?.id === item.id ? (
                      <>
                        <td style={{ padding: '12px' }}>
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            style={{ padding: '6px', width: '100%' }}
                            disabled={loading}
                          />
                        </td>
                        <td style={{ padding: '12px' }}>
                          <input
                            type="number"
                            value={editQuantity}
                            onChange={(e) => setEditQuantity(e.target.value)}
                            style={{ padding: '6px', width: '100px' }}
                            disabled={loading}
                          />
                        </td>
                        <td style={{ padding: '12px' }}>
                          {Number(editQuantity) < 10 && (
                            <span style={{ color: 'red', fontWeight: 'bold' }}>⚠ Low Stock!</span>
                          )}
                        </td>
                        <td style={{ padding: '12px' }}>
                          <button
                            onClick={saveEdit}
                            disabled={loading}
                            style={{
                              marginRight: '8px',
                              padding: '6px 12px',
                              backgroundColor: '#4CAF50',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            disabled={loading}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#999',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                          >
                            Cancel
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td style={{ padding: '12px', fontWeight: '500' }}>{item.item}</td>
                        <td style={{ padding: '12px' }}>{item.quantity}</td>
                        <td style={{ padding: '12px' }}>
                          {item.quantity < 10 && (
                            <span style={{ color: 'red', fontWeight: 'bold' }}>⚠ Low Stock!</span>
                          )}
                          {item.quantity === 0 && (
                            <span style={{ color: 'orange', fontWeight: 'bold' }}>Out of Stock!</span>
                          )}
                        </td>
                        <td style={{ padding: '12px' }}>
                          <button
                            onClick={() => startEdit(item)}
                            disabled={loading}
                            style={{
                              marginRight: '8px',
                              padding: '6px 12px',
                              backgroundColor: '#2196F3',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteItem(item.id, item.item)}
                            disabled={loading}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#f44336',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Summary Stats */}
      {inventory.length > 0 && (
        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: '#e3f2fd',
          borderRadius: '8px'
        }}>
          <strong>Summary:</strong> Total Items: {inventory.length} | 
          Total Quantity: {inventory.reduce((sum, item) => sum + item.quantity, 0)} |
          Low Stock Items: {inventory.filter(item => item.quantity < 10).length}
        </div>
      )}
    </div>
  );
}

export default AdminInventory;