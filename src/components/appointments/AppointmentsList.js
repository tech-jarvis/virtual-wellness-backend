import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Paper, Box, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, CircularProgress, Button, 
  Dialog, DialogTitle, DialogContent, DialogActions, FormControl,
  InputLabel, Select, MenuItem, TextField, IconButton, DialogContentText
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import axios from 'axios';

const AppointmentsList = () => {
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [editAppointmentDate, setEditAppointmentDate] = useState(new Date());
  const [editClientId, setEditClientId] = useState('');
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState(null);
  
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelAppointmentId, setCancelAppointmentId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [appointmentsResponse, clientsResponse] = await Promise.all([
          axios.get('http://localhost:3000/api/v1/appointments'),
          axios.get('http://localhost:3000/api/v1/clients')
        ]);
        
        setAppointments(appointmentsResponse.data);
        setClients(clientsResponse.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch data. Please try again later.');
        setLoading(false);
        console.error('Error fetching data:', err);
      }
    };

    fetchData();
  }, []);

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString();
  };

  const handleEditClick = (appointment) => {
    setSelectedAppointment(appointment);
    setEditAppointmentDate(new Date(appointment.time));
    setEditClientId(appointment.client?.id || '');
    setEditError(null);
    setEditDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!editClientId || !editAppointmentDate) {
      setEditError('Please select a client and appointment date');
      return;
    }

    try {
      setEditLoading(true);
      await axios.put(`http://localhost:3000/api/v1/appointments/${selectedAppointment.id}`, {
        appointment: {
          client_id: editClientId,
          time: editAppointmentDate.toISOString()
        }
      });
      
      const response = await axios.get('http://localhost:3000/api/v1/appointments');
      setAppointments(response.data);
      
      setEditDialogOpen(false);
      setEditLoading(false);
    } catch (err) {
      setEditError('Failed to update appointment. Please try again.');
      setEditLoading(false);
      console.error('Error updating appointment:', err);
    }
  };

  const handleCancelClick = (appointmentId) => {
    setCancelAppointmentId(appointmentId);
    setCancelDialogOpen(true);
  };

  const handleConfirmCancel = async () => {
    try {
      await axios.delete(`http://localhost:3000/api/v1/appointments/${cancelAppointmentId}`);
      
      setAppointments(appointments.filter(app => app.id !== cancelAppointmentId));
      
      setCancelDialogOpen(false);
    } catch (err) {
      console.error('Error cancelling appointment:', err);
      setDeleteError('Failed to cancel appointment. Please try again.');
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md">
        <Box display="flex" justifyContent="center" my={4}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md">
        <Box my={4}>
          <Paper elevation={3} sx={{ p: 3, bgcolor: 'error.light' }}>
            <Typography color="error">{error}</Typography>
          </Paper>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box my={4}>
        <Typography variant="h4" component="h1" gutterBottom>
          Upcoming Appointments
        </Typography>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Time</strong></TableCell>
                <TableCell><strong>Client Name</strong></TableCell>
                <TableCell><strong>Client Email</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.length > 0 ? (
                appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>{formatDateTime(appointment.time)}</TableCell>
                    <TableCell>{appointment.client ? appointment.client.name : 'N/A'}</TableCell>
                    <TableCell>{appointment.client ? appointment.client.email : 'N/A'}</TableCell>
                    <TableCell align="center">
                      <IconButton 
                        color="primary" 
                        onClick={() => handleEditClick(appointment)}
                        aria-label="edit appointment"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton 
                        color="error" 
                        onClick={() => handleCancelClick(appointment.id)}
                        aria-label="cancel appointment"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No appointments found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Appointment</DialogTitle>
        <DialogContent>
          {editError && (
            <Box sx={{ my: 2, p: 2, bgcolor: 'error.light', borderRadius: 1 }}>
              <Typography color="error.dark">{editError}</Typography>
            </Box>
          )}
          
          <Box sx={{ mt: 2 }}>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel id="client-select-label">Client</InputLabel>
              <Select
                labelId="client-select-label"
                value={editClientId}
                label="Client"
                onChange={(e) => setEditClientId(e.target.value)}
                disabled={editLoading || clients.length === 0}
              >
                {clients.map((client) => (
                  <MenuItem key={client.id} value={client.id}>
                    {client.name} - {client.email}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" gutterBottom>
                Appointment Date & Time:
              </Typography>
              <DatePicker
                selected={editAppointmentDate}
                onChange={(date) => setEditAppointmentDate(date)}
                showTimeSelect
                timeFormat="HH:mm"
                timeIntervals={15}
                dateFormat="MMMM d, yyyy h:mm aa"
                minDate={new Date()}
                customInput={
                  <TextField fullWidth />
                }
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleSaveEdit} 
            variant="contained" 
            color="primary"
            disabled={editLoading}
          >
            {editLoading ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>
      
      <Dialog open={cancelDialogOpen} onClose={() => setCancelDialogOpen(false)}>
        <DialogTitle>Cancel Appointment</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to cancel this appointment?
          </DialogContentText>
          {deleteError && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'error.light', borderRadius: 1 }}>
              <Typography color="error.dark">{deleteError}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCancelDialogOpen(false)}>Keep Appointment</Button>
          <Button onClick={handleConfirmCancel} variant="contained" color="error">
            Cancel Appointment
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AppointmentsList;
