import React, { useContext, useState } from 'react';
import Plot from 'react-plotly.js';
import { DataContext } from '../context/DataContext';
import './UnsupervisedAnalysis.css';

export default function UnsupervisedAnalysis() {
  const { data } = useContext(DataContext); // Usamos el CSV cargado
  const [clusters, setClusters] = useState([]);

  const runClustering = () => {
    if (!data || data.length === 0) return;

    // Simulación sencilla: cluster 0 si monto < 500, cluster 1 si monto >= 500
    const mapped = data.map(d => ({
      x: parseFloat(d.Amount) || 0,   // monto
      y: parseFloat(d.Time) || 0,     // hora o timestamp
      cluster: parseFloat(d.Amount) >= 500 ? 1 : 0
    }));
    setClusters(mapped);
  };

  return (
    <div className="unsupervised-container">
      <h2>Detección de Patrones - No Supervisado</h2>
      <button onClick={runClustering}>Ejecutar Clustering</button>
      {clusters.length > 0 && (
        <Plot
          data={[{
            x: clusters.map(c => c.x),
            y: clusters.map(c => c.y),
            mode: 'markers',
            marker: { color: clusters.map(c => c.cluster), colorscale: 'Viridis', size: 8 },
            type: 'scatter'
          }]}
          layout={{ width: 800, height: 500, title: 'Patrones de Transacciones' }}
        />
      )}
    </div>
  );
}
