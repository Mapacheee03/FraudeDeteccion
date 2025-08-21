import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DatasetUploader from './components/DatasetUploader';
import SupervisedAnalysis from './components/SupervisedAnalysis';
import UnsupervisedAnalysis from './components/UnsupervisedAnalysis';
import Dashboard from './components/Dashboard';
import Storytelling from './components/Storytelling';
import DataProvider from './context/DataContext'; // <- tu context

function App() {
  return (
    <DataProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<DatasetUploader />} />
          <Route path="/supervised" element={<SupervisedAnalysis />} />
          <Route path="/unsupervised" element={<UnsupervisedAnalysis />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/storytelling" element={<Storytelling />} />
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
