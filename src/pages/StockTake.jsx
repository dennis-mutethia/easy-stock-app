// src/pages/StockTake.jsx
import { useState, useEffect } from 'react';
import { apiFetch } from '../utils/api';

export default function StockTake() {
  const [stockDate, setStockDate] = useState('2026-01-26'); // today's date
  const [categoryId, setCategoryId] = useState('0'); // 0 = all
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({}); // track which row is saving

  // Fetch stock take data
  useEffect(() => {
    fetchData();
  }, [stockDate, categoryId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (stockDate) params.append('stock_date', stockDate);
      if (categoryId !== '0') params.append('category_id', categoryId);

      const response = await apiFetch(`api/stock/filter/${stockDate}`);
      const data = await response.json();

      if (!response.ok) throw new Error(data.detail || 'Failed to load');

      setItems(data.items || data);
    } catch (err) {
      alert('Error loading stock: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (id, field, value) => {
    const item = items.find(i => i.id === id);
    if (!item) return;

    let opening = item.opening;
    let additions = item.additions;

    if (field === 'opening') opening = Number(value);
    if (field === 'additions') additions = Number(value);

    // Prevent opening > yesterday's closing
    if (opening > item.yesterday_total) {
      alert("Opening stock cannot exceed yesterday's closing stock!");
      return;
    }

    setSaving(prev => ({ ...prev, [id]: true }));

    try {
      const response = await apiFetch(`/api/stock/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          opening: opening,
          additions: additions,
        }),
      });

      if (!response.ok) throw new Error('Update failed');

      // Update local state
      setItems(prevItems =>
        prevItems.map(i =>
          i.id === id
            ? {
                ...i,
                opening: opening,
                additions: additions,
                total_stock: opening + additions,
                sold_today: i.yesterday_total - opening,
              }
            : i
        )
      );

      // Optional: show success toast later
    } catch (err) {
      alert('Save failed: ' + err.message);
      fetchData(); // rollback on error
    } finally {
      setSaving(prev => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header / Filters */}
      <div className="bg-gray-900 border-b border-gray-800 p-6">
        <h1 className="text-3xl font-bold mb-6">Stock Take</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <div>
            <label className="block text-sm font-medium mb-2">Date</label>
            <input
              type="date"
              value={stockDate}
              onChange={(e) => setStockDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500"
            >
              <option value="0">All Categories</option>
              <option value="233">BOTTLES</option>
              <option value="234">CANS</option>
              <option value="231">HALFS</option>
              <option value="238">KEG</option>
              <option value="232">MIZINGA</option>
              <option value="230">QUARTERS</option>
              <option value="236">SOFT DRINKS</option>
              <option value="239">TOTS</option>
              <option value="235">WINES</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="p-6 overflow-x-auto">
        {loading ? (
          <p className="text-center py-10">Loading stock...</p>
        ) : (
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-900">
                <th rowSpan="2" className="px-4 py-3 text-left">Product</th>
                <th rowSpan="2" className="px-4 py-3 text-center">Category</th>
                <th colSpan="2" className="px-4 py-3 text-center border-x border-gray-700">Yesterday</th>
                <th colSpan="3" className="px-4 py-3 text-center">Today</th>
              </tr>
              <tr className="bg-gray-800">
                <th className="px-4 py-2">Total</th>
                <th className="px-4 py-2">Sold</th>
                <th className="px-4 py-2 border-x border-gray-700">Opening</th>
                <th className="px-4 py-2">Additions</th>
                <th className="px-4 py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-gray-800 hover:bg-gray-900">
                  <td className="px-4 py-3 font-medium">{item.product_name}</td>
                  <td className="px-4 py-3 text-center">{item.category_name}</td>
                  <td className="px-4 py-3 text-center">{item.yesterday_total}</td>
                  <td className="px-4 py-3 text-center text-yellow-400">{item.sold_today}</td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min="0"
                      value={item.opening}
                      onChange={(e) => updateItem(item.id, 'opening', e.target.value)}
                      onBlur={(e) => updateItem(item.id, 'opening', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:ring-2 focus:ring-purple-500"
                      disabled={saving[item.id]}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min="0"
                      value={item.additions}
                      onChange={(e) => updateItem(item.id, 'additions', e.target.value)}
                      onBlur={(e) => updateItem(item.id, 'additions', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:ring-2 focus:ring-purple-500"
                      disabled={saving[item.id]}
                    />
                  </td>
                  <td className="px-4 py-3 text-center font-bold">
                    {item.total_stock}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}