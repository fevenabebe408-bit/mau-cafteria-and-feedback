import React, { useState, useEffect } from 'react';

// PAGE: MenuAdmin.js
const MenuAdmin = () => {
  const [meals, setMeals] = useState([]);
  const [mealType, setMealType] = useState('Breakfast');
  const [item, setItem] = useState('');
  const [time, setTime] = useState('');

  const API_URL = process.env.REACT_APP_API_URL || '';

  useEffect(() => {
    fetch(`${API_URL}/api/menu`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => setMeals(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [API_URL]);

  const addMeal = async () => {
    if (!item) return alert('Enter item name');
    const payload = { mealType, item, time };
    try {
      const res = await fetch(`${API_URL}/api/menu`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data && data.success) {
        setMeals(prev => [...prev, { ...payload, _id: data.id }]);
        setItem('');
        setTime('');
        alert('Menu item added');
      } else {
        alert('Failed to add menu');
      }
    } catch (err) {
      alert('Failed to add menu: ' + err.message);
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h3>Daily Menu Management</h3>
      <div style={{ margin: '10px 0' }}>
        <select value={mealType} onChange={e => setMealType(e.target.value)}>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
        </select>
        <input placeholder="Item name" value={item} onChange={e => setItem(e.target.value)} style={{ marginLeft: '8px' }} />
        <input placeholder="Time (e.g. 7:00 AM - 9:00 AM)" value={time} onChange={e => setTime(e.target.value)} style={{ marginLeft: '8px' }} />
        <button onClick={addMeal} style={{ marginLeft: '8px' }}>Add</button>
      </div>

      <div>
        {meals.map(m => (
          <div key={m._id || m.item} style={{ padding: '8px', borderBottom: '1px solid #eee' }}>
            <strong>{m.mealType}:</strong> {m.item} <span style={{ color: '#666' }}>{m.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuAdmin;