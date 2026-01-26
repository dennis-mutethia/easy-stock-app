// src/pages/StockTake.jsx
import { useState, useEffect } from 'react';
import { apiFetch } from '../utils/api';

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>Welcome to the Dashboard!</p>
    </div>
  );
}