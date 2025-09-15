// Date formatting utilities
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Currency formatting
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};

// Text truncation
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

// Scholarship filtering utility
export const filterScholarships = (scholarships, searchTerm, category, sortBy) => {
  let filtered = scholarships;

  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(scholarship =>
      scholarship.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scholarship.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scholarship.eligibility.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Filter by category
  if (category && category !== 'all') {
    filtered = filtered.filter(scholarship => scholarship.category === category);
  }

  // Sort scholarships
  if (sortBy) {
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'amount-high':
          return b.amountNumeric - a.amountNumeric;
        case 'amount-low':
          return a.amountNumeric - b.amountNumeric;
        case 'deadline':
          return new Date(a.deadline) - new Date(b.deadline);
        case 'alphabetical':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }

  return filtered;
};

// Local storage utilities
export const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
};

export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
};
