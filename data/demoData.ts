export const USER_ROLES = [
  { id: '1', label: 'Student', description: 'Current students of JnU' },
  { id: '2', label: 'Teacher', description: 'Faculty members of JnU' },
  { id: '3', label: 'Staff', description: 'Administrative and support staff' },
  { id: '4', label: 'Nearby Resident', description: 'People living around the campus area' },
];

export const SERVICE_CATEGORIES = [
  { id: '1', title: 'Home Tutor', icon: 'book', color: '#4b83f2', description: 'Find reliable tutors for all subjects.', route: '/home-tutor' },
  { id: '2', title: 'Printing & Copy', icon: 'print', color: '#10b981', description: 'Quick document printing and delivery.', route: '/' },
  { id: '3', title: 'Cleaning', icon: 'trash', color: '#f59e0b', description: 'Room, flat, and laundry cleaning.', route: '/' },
  { id: '4', title: 'Photography', icon: 'camera', color: '#ef4444', description: 'Event and personal photography.', route: '/' },
  { id: '5', title: 'Student Panel', icon: 'user', color: '#8b5cf6', description: 'Academic info and results.', route: '/' },
  { id: '6', title: 'Campus Ride', icon: 'bus', color: '#ec4899', description: 'Bus schedule and booking.', route: '/' },
];

// Demo Data for Home Tutor Management
export const TUTORS = [
  { id: 't1', name: 'Rahim Uddin', department: 'Computer Science (CSE)', subject: 'Math, Physics', rating: 4.8, rate: '৳4000/mo', availableDays: '3 Days/Week', avatar: 'RU' },
  { id: 't2', name: 'Fatema Akter', department: 'Mathematics', subject: 'Higher Math, Chemistry', rating: 4.9, rate: '৳5000/mo', availableDays: '4 Days/Week', avatar: 'FA' },
  { id: 't3', name: 'Sajid Hasan', department: 'English', subject: 'English, ICT', rating: 4.5, rate: '৳3500/mo', availableDays: '3 Days/Week', avatar: 'SH' },
  { id: 't4', name: 'Nusrat Jahan', department: 'Physics', subject: 'Physics, Math', rating: 4.7, rate: '৳4500/mo', availableDays: '3 Days/Week', avatar: 'NJ' },
];

export const TUITION_JOBS = [
  { id: 'j1', title: 'Need Math Tutor for Class 9', classLevel: 'Class 9', location: 'Sutrapur', salary: '৳3500', days: '3 Days/Week', postedBy: 'Resident' },
  { id: 'j2', title: 'English & Biology for SSC Candidate', classLevel: 'Class 10 (SSC)', location: 'Tantibazar', salary: '৳5000', days: '4 Days/Week', postedBy: 'Resident' },
  { id: 'j3', title: 'Computer Science Tutor needed', classLevel: 'HSC 1st Year', location: 'Wari', salary: '৳4000', days: '3 Days/Week', postedBy: 'Resident' },
  { id: 'j4', title: 'All Subjects for Class 5 Student', classLevel: 'Class 5', location: 'Luxmibazar', salary: '৳2500', days: '4 Days/Week', postedBy: 'Resident' },
];