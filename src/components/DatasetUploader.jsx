import React, { useContext } from 'react';
import Papa from 'papaparse';
import { DataContext } from '../context/DataContext';
import DataTable from './DataTable';
import './DatasetUploader.css';

export default function DatasetUploader() {
  const { data, setData } = useContext(DataContext);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => setData(results.data),
    });
  };

  return (
    <div className="uploader-card">
      <h2>📁 Subir CSV de transacciones</h2>
      <input type="file" accept=".csv" onChange={handleFileUpload} />
      {data.length > 0 && (
        <>
          <p>{data.length} transacciones cargadas</p>
          <DataTable data={data} />
        </>
      )}
    </div>
  );
}
