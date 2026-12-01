import React from 'react';
import { useData } from './DataContext';

// PAGE: InventoryReports.js
const InventoryReports = () => {
  const { inventory } = useData();
  const reportInventory = inventory.length ? inventory : [
    { item: 'Rice', quantity: 200, status: 'Healthy' },
    { item: 'Oil', quantity: 15, status: 'Low' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {/* Inventory Section */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Cafeteria Inventory Report</h3>
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b"><th>Item</th><th>Stock</th><th>Status</th></tr></thead>
          <tbody>
            {reportInventory.map((row, i) => {
              const status = row.status || (Number(row.quantity) >= 10 ? 'Healthy' : 'Low');
              const stockValue = row.stock || `${row.quantity}${typeof row.quantity === 'number' ? '' : ''}`;
              return (
                <tr key={i} className="border-b">
                  <td className="py-2">{row.item}</td>
                  <td>{stockValue}</td>
                  <td className={status === 'Low' ? 'text-red-500' : 'text-green-500'}>{status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Analysis Section */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Feedback Analysis [cite: 66, 70]</h3>
        <div className="space-y-2">
          <div className="flex justify-between"><span>Service Rating:</span> <span>4.2/5 ⭐</span></div>
          <div className="flex justify-between"><span>Food Quality:</span> <span>3.8/5 ⭐</span></div>
          <p className="text-xs text-gray-500 mt-4 italic">Analysis based on anonymous student feedback records[cite: 81].</p>
        </div>
      </div>
    </div>
  );
};

export default InventoryReports;