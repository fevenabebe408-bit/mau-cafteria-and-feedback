import { useState } from 'react';

function AdminMenu({ menu, setMenu }) {
  const [newItem, setNewItem] = useState('');
  const [mealType, setMealType] = useState('breakfast');
  const [newTime, setNewTime] = useState('');

  // Audio announcement for selected meal
  const testAudioAnnouncement = () => {
    if (!window.speechSynthesis) {
      alert('Audio announcement not supported in this browser.');
      return;
    }
    const meal = menu[mealType];
    if (!meal) return;
    const items = meal.items && meal.items.length > 0 ? meal.items.join(', ') : 'No items';
    const text = `${mealType.charAt(0).toUpperCase() + mealType.slice(1)} menu for today: ${items}. Serving time: ${meal.time || 'not set'}.`;
    const utterance = new window.SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const updateMenu = () => {
    if (newItem) {
      setMenu(prev => ({
        ...prev,
        [mealType]: {
          ...prev[mealType],
          items: [...prev[mealType].items, newItem]
        }
      }));
      setNewItem('');
    }
  };

  const changeTime = () => {
    if (newTime) {
      setMenu(prev => ({
        ...prev,
        [mealType]: {
          ...prev[mealType],
          time: newTime
        }
      }));
      setNewTime('');
    }
  };

  const removeItem = (meal, index) => {
    setMenu(prev => ({
      ...prev,
      [meal]: {
        ...prev[meal],
        items: prev[meal].items.filter((_, i) => i !== index)
      }
    }));
  };

  return (
    <div>
      <h2>Menu Management</h2>
      <button onClick={testAudioAnnouncement} style={{ marginBottom: '16px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', padding: '8px 16px', cursor: 'pointer' }}>
        Test Audio Announcement
      </button>
      <h3>Breakfast: {menu.breakfast.time}</h3>
      <ul>{menu.breakfast.items.map((item, i) => <li key={i}>{item} <button onClick={() => removeItem('breakfast', i)}>Remove</button></li>)}</ul>

      <h3>Lunch: {menu.lunch.time}</h3>
      <ul>{menu.lunch.items.map((item, i) => <li key={i}>{item} <button onClick={() => removeItem('lunch', i)}>Remove</button></li>)}</ul>

      <h3>Dinner: {menu.dinner.time}</h3>
      <ul>{menu.dinner.items.map((item, i) => <li key={i}>{item} <button onClick={() => removeItem('dinner', i)}>Remove</button></li>)}</ul>

      <h3>Add Item</h3>
      <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
        <option value="breakfast">Breakfast</option>
        <option value="lunch">Lunch</option>
        <option value="dinner">Dinner</option>
      </select>
      <input type="text" placeholder="New item" value={newItem} onChange={(e) => setNewItem(e.target.value)} />
      <button onClick={updateMenu}>Add Item</button>
      
      <h3>Change Time</h3>
      <input type="text" placeholder="New time (e.g., 8:00 AM - 10:00 AM)" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
      <button onClick={changeTime}>Update Time</button>
    </div>
  );
}

export default AdminMenu;