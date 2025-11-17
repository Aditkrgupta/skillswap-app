// Utility functions
export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('');
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const getStatusColor = (status) => {
  const colors = {
    pending: '#f39c12',
    accepted: '#27ae60',
    rejected: '#e74c3c',
    completed: '#3498db',
    cancelled: '#95a5a6'
  };
  return colors[status] || '#95a5a6';
};