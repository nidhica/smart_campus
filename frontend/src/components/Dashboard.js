import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Avatar,
  Stack,
} from '@mui/material';
import { 
  Logout, 
  Add, 
  Announcement,
  Warning,
  EventAvailable,
  ManageAccounts,
  History,
  CheckCircle,
  AccessTime,
  LocalActivityOutlined,
} from '@mui/icons-material';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [issues, setIssues] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [resources, setResources] = useState([]);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', content: '' });
  const [newIssue, setNewIssue] = useState({ title: '', description: '', category: '', location: '' });
  const [newBooking, setNewBooking] = useState({ resource_id: '', start_time: '', end_time: '' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);

    // Fetch announcements
    axios.get('http://localhost:5000/api/announcements').then(res => setAnnouncements(res.data));

    // Fetch bookings for the user
    axios.get('http://localhost:5000/api/bookings', { headers: { Authorization: `Bearer ${token}` } }).then(res => setBookings(res.data));

    // Fetch resources
    axios.get('http://localhost:5000/api/resources').then(res => setResources(res.data));

    if (userData.role === 'admin') {
      axios.get('http://localhost:5000/api/issues', { headers: { Authorization: `Bearer ${token}` } }).then(res => setIssues(res.data));
    }
    
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/announcements', newAnnouncement, { headers: { Authorization: `Bearer ${token}` } });
      setNewAnnouncement({ title: '', content: '' });
      // Refresh announcements
      axios.get('http://localhost:5000/api/announcements').then(res => setAnnouncements(res.data));
    } catch (error) {
      alert('Failed to create announcement');
    }
  };

  const handleReportIssue = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/issues', newIssue, { headers: { Authorization: `Bearer ${token}` } });
      setNewIssue({ title: '', description: '', category: '', location: '' });
      alert('Issue reported successfully');
    } catch (error) {
      alert('Failed to report issue');
    }
  };

  const handleBookResource = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/bookings', newBooking, { headers: { Authorization: `Bearer ${token}` } });
      setNewBooking({ resource_id: '', start_time: '', end_time: '' });
      // Refresh bookings
      axios.get('http://localhost:5000/api/bookings', { headers: { Authorization: `Bearer ${token}` } }).then(res => setBookings(res.data));
    } catch (error) {
      alert('Booking failed: ' + error.response?.data?.message);
    }
  };

  const updateIssueStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://localhost:5000/api/issues/${id}`, { status }, { headers: { Authorization: `Bearer ${token}` } });
      // Refresh issues
      axios.get('http://localhost:5000/api/issues', { headers: { Authorization: `Bearer ${token}` } }).then(res => setIssues(res.data));
    } catch (error) {
      alert('Failed to update issue');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'OPEN': return 'error';
      case 'IN_PROGRESS': return 'warning';
      case 'RESOLVED': return 'success';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}>
        <CircularProgress size={60} sx={{ color: '#ffffff' }} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
      <AppBar position="static">
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocalActivityOutlined sx={{ fontSize: 28 }} />
            <Typography variant="h6" component="div" sx={{ fontWeight: 700, letterSpacing: '1px' }}>
              Smart Campus
            </Typography>
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="body2" sx={{ color: '#fff' }}>
                {user?.name}
              </Typography>
              <Chip 
                label={user?.role.toUpperCase()} 
                size="small"
                sx={{ 
                  backgroundColor: 'rgba(255,255,255,0.2)', 
                  color: '#fff',
                  fontWeight: 600,
                  height: 20
                }} 
              />
            </Box>
            <Button color="inherit" startIcon={<Logout />} onClick={handleLogout} sx={{ fontWeight: 600 }}>
              Logout
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Grid container spacing={3}>
          {/* Announcements Section */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardHeader 
                avatar={
                  <Avatar sx={{ backgroundColor: '#1e3c72' }}>
                    <Announcement />
                  </Avatar>
                }
                title="Campus Announcements" 
                titleTypographyProps={{ variant: 'h6' }}
              />
              <CardContent>
                <List>
                  {announcements.length === 0 ? (
                    <Typography color="textSecondary" sx={{ textAlign: 'center', py: 3 }}>
                      No announcements yet
                    </Typography>
                  ) : (
                    announcements.map((a, index) => (
                      <React.Fragment key={a.id}>
                        <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', py: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', mb: 1 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e3c72' }}>
                              {a.title}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#757575' }}>
                              {new Date(a.created_at).toLocaleDateString()}
                            </Typography>
                          </Box>
                          <Typography variant="body2" sx={{ color: '#424242', lineHeight: 1.7 }}>
                            {a.content}
                          </Typography>
                        </ListItem>
                        {index < announcements.length - 1 && <Divider />}
                      </React.Fragment>
                    ))
                  )}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Report Issue Card (for students) */}
            {user?.role === 'student' && (
              <Card sx={{ mb: 3 }}>
                <CardHeader 
                  avatar={
                    <Avatar sx={{ backgroundColor: '#f44336' }}>
                      <Warning />
                    </Avatar>
                  }
                  title="Report Issue"
                  titleTypographyProps={{ variant: 'h6' }}
                />
                <CardContent>
                  <Box component="form" onSubmit={handleReportIssue} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                      label="Issue Title"
                      value={newIssue.title}
                      onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                      required
                      fullWidth
                      size="small"
                      placeholder="e.g., Broken WiFi in Library"
                    />
                    <TextField
                      label="Description"
                      value={newIssue.description}
                      onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                      required
                      fullWidth
                      multiline
                      rows={3}
                      size="small"
                      placeholder="Describe the issue in detail"
                    />
                    <TextField
                      label="Category"
                      value={newIssue.category}
                      onChange={(e) => setNewIssue({ ...newIssue, category: e.target.value })}
                      required
                      fullWidth
                      size="small"
                      placeholder="e.g., Facility, Technology, Maintenance"
                    />
                    <TextField
                      label="Location"
                      value={newIssue.location}
                      onChange={(e) => setNewIssue({ ...newIssue, location: e.target.value })}
                      required
                      fullWidth
                      size="small"
                      placeholder="Where is this issue located?"
                    />
                    <Button type="submit" variant="contained" fullWidth startIcon={<Add />} sx={{ mt: 1 }}>
                      Report Issue
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            )}

            {/* Create Announcement Card (for admins) */}
            {user?.role === 'admin' && (
              <Card sx={{ mb: 3 }}>
                <CardHeader 
                  avatar={
                    <Avatar sx={{ backgroundColor: '#2196f3' }}>
                      <Announcement />
                    </Avatar>
                  }
                  title="Create Announcement"
                  titleTypographyProps={{ variant: 'h6' }}
                />
                <CardContent>
                  <Box component="form" onSubmit={handleCreateAnnouncement} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                      label="Title"
                      value={newAnnouncement.title}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                      required
                      fullWidth
                      size="small"
                    />
                    <TextField
                      label="Content"
                      value={newAnnouncement.content}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                      required
                      fullWidth
                      multiline
                      rows={3}
                      size="small"
                    />
                    <Button type="submit" variant="contained" color="success" fullWidth startIcon={<Add />} sx={{ mt: 1 }}>
                      Create Announcement
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            )}

            {/* Book Resource Card */}
            <Card>
              <CardHeader 
                avatar={
                  <Avatar sx={{ backgroundColor: '#4caf50' }}>
                    <EventAvailable />
                  </Avatar>
                }
                title="Book Resource"
                titleTypographyProps={{ variant: 'h6' }}
              />
              <CardContent>
                <Box component="form" onSubmit={handleBookResource} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="resource-label">Select Resource</InputLabel>
                    <Select
                      labelId="resource-label"
                      id="resource"
                      value={newBooking.resource_id}
                      label="Select Resource"
                      onChange={(e) => setNewBooking({ ...newBooking, resource_id: e.target.value })}
                      required
                    >
                      {resources.map(resource => (
                        <MenuItem key={resource.id} value={resource.id}>
                          {resource.name} ({resource.type})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <TextField
                    label="Start Time"
                    type="datetime-local"
                    variant="outlined"
                    value={newBooking.start_time}
                    onChange={(e) => setNewBooking({ ...newBooking, start_time: e.target.value })}
                    required
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    sx={{ '& .MuiInputLabel-root': { transform: 'translate(14px, -6px) scale(0.75)' } }}
                    inputProps={{ step: 300 }}
                  />
                  <TextField
                    label="End Time"
                    type="datetime-local"
                    variant="outlined"
                    value={newBooking.end_time}
                    onChange={(e) => setNewBooking({ ...newBooking, end_time: e.target.value })}
                    required
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    sx={{ '& .MuiInputLabel-root': { transform: 'translate(14px, -6px) scale(0.75)' } }}
                    inputProps={{ step: 300 }}
                  />
                  <Button type="submit" variant="contained" color="info" fullWidth startIcon={<Add />} sx={{ mt: 1 }}>
                    Book Resource
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Admin Issues Management Section */}
        {user?.role === 'admin' && (
          <Box sx={{ mt: 4 }}>
            <Card>
              <CardHeader 
                avatar={
                  <Avatar sx={{ backgroundColor: '#ff9800' }}>
                    <ManageAccounts />
                  </Avatar>
                }
                title="Manage Issues"
                titleTypographyProps={{ variant: 'h6' }}
              />
              <CardContent>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700 }}>Title</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {issues.map(i => (
                        <TableRow key={i.id} sx={{ '&:hover': { backgroundColor: 'rgba(30, 60, 114, 0.05)' } }}>
                          <TableCell>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e3c72' }}>
                                {i.title}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#757575' }}>
                                {i.category} â€¢ {i.location}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={i.status}
                              color={getStatusColor(i.status)}
                              size="small"
                              variant="filled"
                              icon={
                                i.status === 'RESOLVED' ? <CheckCircle /> :
                                i.status === 'IN_PROGRESS' ? <AccessTime /> :
                                <Warning />
                              }
                            />
                          </TableCell>
                          <TableCell>
                            {i.status === 'OPEN' && (
                              <Button
                                variant="outlined"
                                color="warning"
                                size="small"
                                sx={{ mr: 1 }}
                                onClick={() => updateIssueStatus(i.id, 'IN_PROGRESS')}
                              >
                                Start
                              </Button>
                            )}
                            {i.status === 'IN_PROGRESS' && (
                              <Button
                                variant="outlined"
                                color="success"
                                size="small"
                                onClick={() => updateIssueStatus(i.id, 'RESOLVED')}
                              >
                                Resolve
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Box>
        )}

        {/* Booking History Section */}
        <Box sx={{ mt: 4 }}>
          <Card>
            <CardHeader 
              avatar={
                <Avatar sx={{ backgroundColor: '#2196f3' }}>
                  <History />
                </Avatar>
              }
              title="Your Booking History"
              titleTypographyProps={{ variant: 'h6' }}
            />
            <CardContent>
              <List>
                {bookings.length === 0 ? (
                  <Typography color="textSecondary" sx={{ textAlign: 'center', py: 3 }}>
                    No bookings yet. Book a resource to get started!
                  </Typography>
                ) : (
                  bookings.map((b, index) => (
                    <React.Fragment key={b.id}>
                      <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', py: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%', mb: 1 }}>
                          <Avatar sx={{ backgroundColor: '#4caf50' }}>
                            <EventAvailable />
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e3c72' }}>
                              Resource Booking
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#757575' }}>
                              {b.start_time ? new Date(b.start_time.replace(' ', 'T')).toLocaleString() : 'N/A'} to {b.end_time ? new Date(b.end_time.replace(' ', 'T')).toLocaleString() : 'N/A'}
                            </Typography>
                          </Box>
                          <Chip 
                            label="Active"
                            size="small"
                            color="success"
                            variant="filled"
                          />
                        </Box>
                      </ListItem>
                      {index < bookings.length - 1 && <Divider />}
                    </React.Fragment>
                  ))
                )}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

export default Dashboard;

