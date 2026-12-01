import { useState, useEffect } from 'react';

function StaffInventory({ inventory, setInventory }) {
  const API_URL = process.env.REACT_APP_API_URL || '';
  const [newItem, setNewItem] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [editingItem, setEditingItem] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [editQuantity, setEditQuantity] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Load inventory on component mount
  useEffect(() => {
    loadInventory();
  }, []);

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
        body: JSON.stringify({ item: newItem.trim(), quantity }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setInventory(prev => [...prev, { id: data.id, item: newItem.trim(), quantity }]);
        setNewItem('');
        setQuantity(0);
      } else {
        alert('Failed to add item: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Add inventory error:', error);
      alert('Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (item, newQty) => {
    if (!item || !item.id) return;
    if (newQty < 0) {
      alert('Quantity cannot be negative');
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/inventory/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQty }),
      });
      if (res.ok) {
        setInventory(prev => prev.map(i => i && i.id === item.id ? { ...i, quantity: newQty } : i));
      } else {
        alert('Failed to update quantity');
      }
    } catch (error) {
      console.error('Update quantity error:', error);
      alert('Failed to update quantity');
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (item) => {
    if (!item || !item.id) return;
    if (window.confirm(`Are you sure you want to remove "${item.item || 'this item'}"?`)) {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/inventory/${item.id}`, {
          method: 'DELETE',
        });
        if (res.ok) {
          setInventory(prev => prev.filter(i => i && i.id !== item.id));
        } else {
          alert('Failed to remove item');
        }
      } catch (error) {
        console.error('Remove item error:', error);
        alert('Failed to remove item');
      } finally {
        setLoading(false);
      }
    }
  };

  const startEdit = (item) => {
    if (!item) return;
    setEditingItem(item);
    setEditValue(item.item || '');
    setEditQuantity(item.quantity || 0);
  };

  const saveEdit = async () => {
    if (!editingItem || !editValue.trim() || editQuantity < 0) {
      alert('Please enter valid item name and quantity');
      return;
    }
    
    setLoading(true);
    try {
      // Update item name and quantity
      const res = await fetch(`${API_URL}/api/inventory/${editingItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          item: editValue.trim(),
          quantity: editQuantity 
        }),
      });
      
      if (res.ok) {
        setInventory(prev => prev.map(i => 
          i && i.id === editingItem.id 
            ? { ...i, item: editValue.trim(), quantity: editQuantity }
            : i
        ));
        setEditingItem(null);
        setEditValue('');
        setEditQuantity(0);
      } else {
        alert('Failed to update item');
      }
    } catch (error) {
      console.error('Edit item error:', error);
      alert('Failed to update item');
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setEditValue('');
    setEditQuantity(0);
  };

  const loadInventory = () => {
    setLoading(true);
    fetch(`${API_URL}/api/inventory`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => {
        if (Array.isArray(data)) {
          // Filter out any undefined or null items
          const validInventory = data.filter(item => item && item.item !== undefined);
          setInventory(validInventory);
        }
      })
      .catch(() => alert('Failed to load inventory'))
      .finally(() => setLoading(false));
  };

  // Safe filtering with null checks
  const filteredInventory = Array.isArray(inventory) 
    ? inventory.filter(item => item && item.item && item.item.toLowerCase().includes((searchTerm || '').toLowerCase()))
    : [];

  const getTotalItems = () => {
    return filteredInventory.reduce((sum, item) => sum + (item.quantity || 0), 0);
  };

  const getLowStockCount = () => {
    return filteredInventory.filter(item => (item.quantity || 0) < 10).length;
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📦 Inventory Management System</h2>
        <button onClick={loadInventory} style={styles.refreshButton} disabled={loading}>
          🔄 {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{filteredInventory.length}</div>
          <div style={styles.statLabel}>Total Items</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{getTotalItems()}</div>
          <div style={styles.statLabel}>Total Quantity</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statNumber, color: '#e74c3c'}}>{getLowStockCount()}</div>
          <div style={styles.statLabel}>Low Stock Items</div>
        </div>
      </div>

      {/* Add Item Section */}
      <div style={styles.addSection}>
        <h3 style={styles.sectionTitle}>➕ Add New Item</h3>
        <div style={styles.addForm}>
          <input 
            type="text" 
            placeholder="Item name" 
            value={newItem} 
            onChange={(e) => setNewItem(e.target.value)}
            style={styles.input}
            disabled={loading}
          />
          <input 
            type="number" 
            placeholder="Quantity" 
            value={quantity} 
            onChange={(e) => setQuantity(Math.max(0, Number(e.target.value)))}
            style={{...styles.input, width: '120px'}}
            disabled={loading}
            min="0"
          />
          <button onClick={addInventory} style={styles.addButton} disabled={loading}>
            {loading ? 'Adding...' : 'Add to Inventory'}
          </button>
        </div>
      </div>

      {/* Search Section */}
      <div style={styles.searchSection}>
        <input 
          type="text" 
          placeholder="🔍 Search items..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
          disabled={loading}
        />
      </div>

      {/* Inventory List */}
      <div style={styles.inventorySection}>
        <h3 style={styles.sectionTitle}>📋 Current Inventory</h3>
        {filteredInventory.length === 0 ? (
          <div style={styles.emptyState}>
            {searchTerm ? 'No matching items found.' : 'No items found. Add some items to get started!'}
          </div>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.th}>Item Name</th>
                  <th style={styles.th}>Quantity</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((item) => (
                  <tr key={item.id || Math.random()} style={styles.tableRow}>
                    {editingItem?.id === item.id ? (
                      <>
                        <td style={styles.td}>
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            style={styles.editInput}
                            autoFocus
                          />
                        </td>
                        <td style={styles.td}>
                          <input
                            type="number"
                            value={editQuantity}
                            onChange={(e) => setEditQuantity(Math.max(0, Number(e.target.value)))}
                            style={styles.editInput}
                            min="0"
                          />
                        </td>
                        <td style={styles.td}>
                          {editQuantity < 10 && editQuantity > 0 && <span style={styles.lowStock}>⚠️ Low Stock</span>}
                          {editQuantity === 0 && <span style={styles.outOfStock}>🚫 Out of Stock</span>}
                        </td>
                        <td style={styles.td}>
                          <button onClick={saveEdit} style={styles.saveButton} disabled={loading}>
                            💾 Save
                          </button>
                          <button onClick={cancelEdit} style={styles.cancelButton} disabled={loading}>
                            ❌ Cancel
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td style={styles.td}>
                          <strong>{item.item || 'Unnamed Item'}</strong>
                        </td>
                        <td style={styles.td}>
                          <input 
                            type="number" 
                            value={item.quantity || 0} 
                            onChange={(e) => updateQuantity(item, Math.max(0, Number(e.target.value)))}
                            style={styles.quantityInput}
                            disabled={loading}
                            min="0"
                          />
                        </td>
                        <td style={styles.td}>
                          {(item.quantity || 0) === 0 ? (
                            <span style={styles.outOfStock}>🚫 Out of Stock</span>
                          ) : (item.quantity || 0) < 10 ? (
                            <span style={styles.lowStock}>⚠️ Low Stock ({item.quantity} left)</span>
                          ) : (
                            <span style={styles.inStock}>✅ In Stock</span>
                          )}
                        </td>
                        <td style={styles.td}>
                          <button onClick={() => startEdit(item)} style={styles.editButton} disabled={loading}>
                            ✏️ Edit
                          </button>
                          <button onClick={() => removeItem(item)} style={styles.removeButton} disabled={loading}>
                            🗑️ Remove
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
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '30px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  title: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '28px',
  },
  refreshButton: {
    padding: '10px 20px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background-color 0.3s',
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '10px',
  },
  statLabel: {
    fontSize: '14px',
    color: '#7f8c8d',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  addSection: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: '15px',
    color: '#2c3e50',
    fontSize: '20px',
  },
  addForm: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  input: {
    flex: 1,
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  searchSection: {
    marginBottom: '20px',
  },
  searchInput: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    outline: 'none',
  },
  inventorySection: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#34495e',
    color: 'white',
  },
  th: {
    padding: '15px',
    textAlign: 'left',
    fontWeight: 'bold',
  },
  tableRow: {
    borderBottom: '1px solid #ecf0f1',
    transition: 'background-color 0.3s',
  },
  td: {
    padding: '15px',
    verticalAlign: 'middle',
  },
  quantityInput: {
    width: '80px',
    padding: '8px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    textAlign: 'center',
  },
  editInput: {
    width: '100%',
    padding: '8px',
    fontSize: '14px',
    border: '1px solid #3498db',
    borderRadius: '5px',
  },
  addButton: {
    padding: '12px 24px',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    ':hover': {
      backgroundColor: '#219a52',
    },
  },
  editButton: {
    padding: '8px 12px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '5px',
    fontSize: '14px',
  },
  removeButton: {
    padding: '8px 12px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  saveButton: {
    padding: '8px 12px',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '5px',
    fontSize: '14px',
  },
  cancelButton: {
    padding: '8px 12px',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  lowStock: {
    color: '#e67e22',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  outOfStock: {
    color: '#e74c3c',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  inStock: {
    color: '#27ae60',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
    color: '#7f8c8d',
    fontSize: '18px',
  },
};

export default StaffInventory;