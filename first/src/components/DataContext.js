import React, { createContext, useState, useContext, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [menu, setMenu] = useState({
    breakfast: { items: ['Tea', 'Bread', 'Egg'], date: new Date().toISOString() },
    lunch: { items: ['Rice', 'Meat', 'Salad'], date: new Date().toISOString() },
    dinner: { items: ['Pasta', 'Soup', 'Juice'], date: new Date().toISOString() }
  });
  
  const [feedback, setFeedback] = useState([]);
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Rice', quantity: 100, unit: 'kg', threshold: 20 },
    { id: 2, name: 'Meat', quantity: 50, unit: 'kg', threshold: 10 },
    { id: 3, name: 'Vegetables', quantity: 75, unit: 'kg', threshold: 15 }
  ]);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Welcome to the Cafeteria System', date: new Date().toISOString(), read: false }
  ]);

  useEffect(() => {
    // Load data from localStorage
    const storedMenu = localStorage.getItem('menu');
    const storedFeedback = localStorage.getItem('feedback');
    const storedInventory = localStorage.getItem('inventory');
    const storedNotifications = localStorage.getItem('notifications');
    
    if (storedMenu) setMenu(JSON.parse(storedMenu));
    if (storedFeedback) setFeedback(JSON.parse(storedFeedback));
    if (storedInventory) setInventory(JSON.parse(storedInventory));
    if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
  }, []);

  useEffect(() => {
    // Save data to localStorage
    localStorage.setItem('menu', JSON.stringify(menu));
    localStorage.setItem('feedback', JSON.stringify(feedback));
    localStorage.setItem('inventory', JSON.stringify(inventory));
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [menu, feedback, inventory, notifications]);

  const addFeedback = (newFeedback) => {
    setFeedback(prev => [...prev, { ...newFeedback, id: Date.now(), date: new Date().toISOString() }]);
  };

  const addNotification = (message) => {
    setNotifications(prev => [...prev, { id: Date.now(), message, date: new Date().toISOString(), read: false }]);
  };

  return (
    <DataContext.Provider value={{
      menu, setMenu,
      feedback, setFeedback, addFeedback,
      inventory, setInventory,
      notifications, setNotifications, addNotification
    }}>
      {children}
    </DataContext.Provider>
  );
};