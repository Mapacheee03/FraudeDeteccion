import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';

export default function SupervisedAnalysis() {
  const { data } = useContext(DataContext);

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Supervisado - Transacciones</h2>
      <p>Total de transacciones cargadas: {data.length}</p>
      {data.length > 0 && (
        <table border="1" cellPadding="5" style={{ marginTop: '1rem' }}>
          <thead>
            <tr>
              {Object.keys(data[0]).map((key) => (
                <th key={key}>{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 10).map((row, i) => ( // solo muestra primeras 10 filas
              <tr key={i}>
                {Object.values(row).map((val, j) => (
                  <td key={j}>{val}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
