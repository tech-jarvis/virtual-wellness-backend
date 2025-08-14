import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Box, TextField, Button, MenuItem, FormControl, InputLabel, Select, Grid } from '@mui/material';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import './Dashboard.css';
import axios from 'axios';

const Dashboard = () => {
  const [appointmentDate, setAppointmentDate] = useState(new Date());
  const [selectedClient, setSelectedClient] = useState('');
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:3000/api/v1/clients');
        setClients(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load clients. Please try again later.');
        setLoading(false);
        console.error('Error fetching clients:', err);
      }
    };

    fetchClients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedClient || !appointmentDate) {
      setError('Please select a client and appointment date');
      return;
    }

    try {
      setLoading(true);
      await axios.post('http://localhost:3000/api/v1/appointments', {
        appointment: {
          client_id: selectedClient,
          time: appointmentDate.toISOString()
        }
      });
      
      setSuccess(true);
      setError(null);
      setLoading(false);
      
      setSelectedClient('');
      setAppointmentDate(new Date());
      
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError('Failed to schedule appointment. Please try again.');
      setLoading(false);
      console.error('Error creating appointment:', err);
    }
  };

  return (
    <Container maxWidth="md">
      <Box my={4}>
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom
          sx={{
            fontSize: { xs: '1.8rem', sm: '2.125rem' },
            textAlign: { xs: 'center', sm: 'left' }
          }}
        >
          Dashboard
        </Typography>
        
        <Paper elevation={3} sx={{ 
          p: { xs: 2, sm: 3 }, 
          mt: 3,
          overflow: 'hidden'
        }}>
          <Typography 
            variant="h5" 
            component="h2" 
            gutterBottom
            sx={{
              fontSize: { xs: '1.3rem', sm: '1.5rem' },
              textAlign: { xs: 'center', sm: 'left' }
            }}
          >
            Schedule a New Appointment
          </Typography>
          
          {success && (
            <Box sx={{ my: 2, p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
              <Typography color="success.dark">
                Appointment scheduled successfully!
              </Typography>
            </Box>
          )}
          
          {error && (
            <Box sx={{ my: 2, p: 2, bgcolor: 'error.light', borderRadius: 1 }}>
              <Typography color="error.dark">{error}</Typography>
            </Box>
          )}
          
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}
            sx={{ flexDirection: 'column' }}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="client-select-label">Client</InputLabel>
                  <Select
                    labelId="client-select-label"
                    value={selectedClient}
                    label="Client"
                    onChange={(e) => setSelectedClient(e.target.value)}
                    disabled={loading || clients.length === 0}
                  >
                    {clients.map((client) => (
                      <MenuItem key={client.id} value={client.id}>
                        {client.name} - {client.email}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="subtitle1">Appointment Date & Time:</Typography>
                <div style={{ width: '100%' }}>
                  <DatePicker
                    selected={appointmentDate}
                    onChange={(date) => setAppointmentDate(date)}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    dateFormat="MMMM d, yyyy h:mm aa"
                    minDate={new Date()}
                    customInput={
                      <TextField fullWidth />
                    }
                    wrapperClassName="datePicker-fullWidth"
                  />
                </div>
              </Grid>
              
              <Grid item xs={12}>
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="primary" 
                  fullWidth
                  disabled={loading}
                >
                  {loading ? 'Scheduling...' : 'Schedule Appointment'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default Dashboard;
