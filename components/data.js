// Sample data for the business home page. Replace with portal API data.

export const company = { name: 'win win', user: 'mohammed a...' };

export const tints = ['#e8e6b5', '#f2dfc4', '#d9e6cf', '#e6e0d3', '#f0e3a6', '#d5e3e6'];
export const memberPool = ['AM', 'OK', 'FR', 'YH', 'MS', 'KN', 'NA', 'HS', 'LH', 'RJ', 'SA', 'MB'];
export const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('');

export const nav = [
  { label: 'Home', icon: 'home', active: true },
  { label: 'Dashboard', icon: 'grid' },
  { label: 'Events', icon: 'ticket' },
  { label: 'Jobs', icon: 'briefcase' },
  { label: 'News & Updates', icon: 'news' },
  { label: 'Communities', icon: 'people' },
  { label: 'Reports and Analysis', icon: 'report' },
  { label: 'Candidates', icon: 'candidate' },
  { label: 'Chats', icon: 'chat' },
  { label: 'Subscription', icon: 'star' },
  { label: 'Profile', icon: 'user' },
  { label: 'Change Password', icon: 'key' },
  { label: 'Logout', icon: 'power', logout: true },
];

export const stats = [
  { label: 'Active Jobs', value: 4, note: '2 closing this month', bg: '#e8f1fd', color: '#3d8bfd', icon: 'briefcase' },
  { label: 'Job Applicants', value: 33, note: '+8 this week', bg: '#efeaff', color: '#6a3df5', icon: 'user' },
  { label: 'Registrations', value: 147, note: '+21 this week', bg: '#e7f6ea', color: '#3fb55b', icon: 'ticket' },
  { label: 'Post Interactions', value: 68, note: '+15 this week', bg: '#fff0e6', color: '#f07b3f', icon: 'heart' },
];

export const news = [
  {
    id: 1, org: 'win win', own: true, tag: 'YOUR POST', date: '28 Nov 2026',
    text: 'We’re hiring! Four new roles are now open on Highlight — Data Analyst, Marketing Specialist and more. Apply through our company page.',
    comment: { name: 'Khalid Noor', text: '“Is the Data Analyst role open to fresh graduates?”', when: '1h' },
    likes: 24, comments: 6, shares: 3,
  },
  { id: 2, org: 'Scale AI', logo: 'scale', sub: 'Limited Liability Company (LLC) · 19 Nov 2026', text: 'Even the best investors can be wrong.', likes: 0, shares: 1, image: true },
  { id: 3, org: 'Highlight', logo: 'highlight', tag: 'DATA SCIENCE', date: '15 Nov 2026', text: 'The Data Science community is now open — follow it to reach new Emirati specialists in data and AI.', likes: 24, shares: 5 },
  { id: 4, org: 'win win', own: true, tag: 'YOUR NEWS', date: '10 Nov 2026', text: 'Registrations are open for our Open Day on 12 December — meet our team and learn about upcoming roles.', likes: 31, comments: 4 },
];

export const jobs = [
  { title: 'Data Analyst', category: 'Information Technology', type: 'Full-Time', level: 'Entry-level', location: 'Dubai', due: '31 Dec 2026', openings: 2, status: 'Approved', applicants: 18 },
  { title: 'Marketing Specialist', category: 'Marketing', type: 'Contract', level: 'Mid-level', location: 'Abu Dhabi', due: '20 Dec 2026', openings: 1, status: 'Approved', applicants: 9 },
  { title: 'Sustainability Consultant', category: 'Environment and Climate', type: 'Freelance', level: 'Senior', location: 'Remote', due: '10 Jan 2027', openings: 1, status: 'Approved', applicants: 6 },
  { title: 'Software Engineering Intern', category: 'Information Technology', type: 'Internship', level: 'Entry-level', location: 'Dubai', due: '15 Jan 2027', openings: 3, status: 'Pending', applicants: 0 },
];

export const events = [
  { mon: 'DEC', day: '12', title: 'win win Open Day', place: 'Dubai Design District', time: '10:00 AM', registered: 84 },
  { mon: 'DEC', day: '18', title: 'Careers in Data — Info Session', place: 'Online', time: '6:30 PM', registered: 37 },
  { mon: 'JAN', day: '08', title: 'Emirati Talent Meetup', place: 'Abu Dhabi, Hub71', time: '4:00 PM', registered: 26 },
  { mon: 'JAN', day: '21', title: 'Sustainability Hiring Day', place: 'Sharjah Research Park', time: '9:00 AM', registered: 0 },
];

export const applicants = [
  { name: 'Aisha Al Mansoori', job: 'Data Analyst', type: 'Full-Time', when: '2h ago' },
  { name: 'Omar Khalid', job: 'Marketing Specialist', type: 'Contract', when: '5h ago' },
  { name: 'Fatima Rashed', job: 'Data Analyst', type: 'Full-Time', when: 'Yesterday' },
  { name: 'Yousef Haddad', job: 'Sustainability Consultant', type: 'Freelance', when: '2 days ago' },
];

export const interactions = [
  { name: 'Khalid Noor', kind: 'comment', verb: 'commented on your post', quote: '“Is the Data Analyst role open to fresh graduates?”', when: '1h' },
  { name: 'Mariam Saeed', kind: 'like', verb: 'liked your post', quote: 'We’re hiring! Four new roles are now open…', when: '2h' },
  { name: 'Hamad Saif', kind: 'comment', verb: 'commented on your news', quote: '“Will the Open Day be streamed online?”', when: '4h' },
  { name: 'Noura Ali', kind: 'like', verb: 'liked your news', quote: 'Registrations are open for our Open Day…', when: '6h' },
];

export const communities = [
  { name: 'Information Technology', members: 48 },
  { name: 'Marketing', members: 126 },
  { name: 'Food and Water Security', members: 32 },
  { name: 'Environment and Climate', members: 74 },
  { name: 'Data Science', members: 5 },
];
