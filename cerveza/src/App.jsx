import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GestionItems from './pages/GestionItems';

const RutaProtegida = ({ children }) => {

  const token = localStorage.getItem('token');
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

const LoginSimulado = () => {
  const manejarLoginDummy = () => {
    localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummyToken...');
    window.location.href = '/gestion';
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h2>Taller JWT: Inicio de Sesión</h2>
      <p>Debes autenticarte para poder gestionar el inventario de imágenes BLOB.</p>
      <button 
        onClick={manejarLoginDummy}
        style={{
          padding: '10px 20px',
          backgroundColor: '#2e7d32',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Simular Login (Generar Token JWT)
      </button>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/login" element={<LoginSimulado />} />
        
        <Route path="/" element={<Navigate to="/gestion" replace />} />

        <Route 
          path="/gestion" 
          element={
            <RutaProtegida>
              <GestionItems />
            </RutaProtegida>
          } 
        />

        <Route path="*" element={<Navigate to="/gestion" replace />} />
      </Routes>
    </Router>
  );
}

export default App;