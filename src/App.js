import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, CssBaseline, Container } from '@mui/material';
import './App.css';

// Components
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import ClientsList from './components/clients/ClientsList';
import AppointmentsList from './components/appointments/AppointmentsList';

function App() {
  return (
    <Router>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<ClientsList />} />
            <Route path="/appointments" element={<AppointmentsList />} />
          </Routes>
        </Container>
      </Box>
    </Router>
  );
}

export default App;
