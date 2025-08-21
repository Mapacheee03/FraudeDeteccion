import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import './Dashboard.css';

export default function Dashboard() {
  const { data } = useContext(DataContext);

  const totalTransactions = data.length;
  const totalFraud = data.filter(d => d.IsFraud === "1" || d.IsFraud === 1).length;
  const fraudPercent = totalTransactions ? ((totalFraud / totalTransactions) * 100).toFixed(2) : 0;

  return (
    <div className="dashboard-container">
      <div className="card">
        <h3>Total transacciones</h3>
        <p>{totalTransactions}</p>
      </div>
      <div className="card">
        <h3>Total fraudes</h3>
        <p>{totalFraud}</p>
      </div>
      <div className="card">
        <h3>% Fraude</h3>
        <p>{fraudPercent}%</p>
      </div>
    </div>
  );
}
