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
    image: { src: 'https://images.unsplash.com/photo-1759844197486-5b3612c7d534?auto=format&fit=crop&w=1200&q=75', alt: 'Two colleagues working together on a laptop in an office', credit: 'Kristina Spremo / Unsplash' },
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

// Mixed home feed: news, events and jobs from different companies (sample data).
// Interleaved news → event → job so the feed reads like a timeline.
// Photos: Unsplash (free under the Unsplash License); jobs have no image.
export const feed = [
  { id: 'n1', kind: 'news', org: 'Scale AI', orgType: 'Limited Liability Company (LLC)', logo: 'scale', date: '19 Nov 2026',
    text: 'Even the best investors can be wrong.',
    image: { src: 'https://images.unsplash.com/photo-1640184713857-87da4a47102e?auto=format&fit=crop&w=1200&q=75', alt: 'Aerial view of Dubai downtown and the financial centre', credit: 'Kate Trysh / Unsplash' }, likes: 0, comments: 0, shares: 1 },
  { id: 'e1', kind: 'event', org: 'Highlight', orgType: 'Official', logo: 'highlight', date: '2 days ago',
    text: 'Join us for a full day on how AI is reshaping food and water security in the UAE.',
    image: { src: 'https://images.unsplash.com/photo-1600231295335-a5e1fe98052f?auto=format&fit=crop&w=1200&q=75', alt: 'Date palm trees under a blue sky in Dubai', credit: 'Mohammed Ayman / Unsplash' },
    event: { mon: 'DEC', day: '12', title: 'AI in Food Security Summit', place: 'Dubai World Trade Centre', time: '10:00 AM', registered: 84 },
    likes: 41, comments: 7, shares: 12 },
  { id: 'j1', kind: 'job', org: 'Falcon Data Co.', orgType: 'Information Technology', logo: 'initials', color: '#d5e3e6', date: '3 days ago',
    text: 'We’re growing our data platform team and looking for Emirati talent to join us.',
    job: { title: 'Data Engineer', place: 'Abu Dhabi', chips: ['FULL-TIME', 'MID-LEVEL', '2 OPENINGS'], applicants: 23 },
    likes: 18, comments: 3, shares: 4 },
  { id: 'n2', kind: 'news', org: 'win win', orgType: 'Your company', logo: 'winwin', own: true, date: '28 Nov 2026',
    text: 'We’re hiring! Four new roles are now open on Highlight — Data Analyst, Marketing Specialist and more. Apply through our company page.',
    image: { src: 'https://images.unsplash.com/photo-1759844197486-5b3612c7d534?auto=format&fit=crop&w=1200&q=75', alt: 'Two colleagues working together on a laptop in an office', credit: 'Kristina Spremo / Unsplash' },
    comment: { initials: 'KN', name: 'Khalid Noor', text: '“Is the Data Analyst role open to fresh graduates?”', when: '1h' },
    likes: 24, comments: 6, shares: 3 },
  { id: 'e2', kind: 'event', org: 'GreenOasis', orgType: 'Environment and Climate', logo: 'initials', color: '#d9e6cf', date: '4 days ago',
    text: 'An evening meetup for climate professionals and graduates — talks, networking and open roles.',
    image: { src: 'https://images.unsplash.com/photo-1701712937498-7c25c4b2da47?auto=format&fit=crop&w=1200&q=75', alt: 'Jubail Mangrove Park in Abu Dhabi', credit: 'Vivek Vg / Unsplash' },
    event: { mon: 'DEC', day: '18', title: 'Climate Action Meetup', place: 'Abu Dhabi, Hub71', time: '6:30 PM', registered: 37 },
    likes: 22, comments: 2, shares: 5 },
  { id: 'j2', kind: 'job', org: 'Scale AI', orgType: 'Limited Liability Company (LLC)', logo: 'scale', date: '5 days ago',
    text: 'Our design team is hiring — help us shape products used across the region.',
    job: { title: 'Product Designer', place: 'Dubai', chips: ['CONTRACT', 'SENIOR', '1 OPENING'], applicants: 11 },
    likes: 15, comments: 1, shares: 2 },
  { id: 'n3', kind: 'news', org: 'Highlight', orgType: 'Official', logo: 'highlight', date: '15 Nov 2026',
    text: 'The Data Science community is now open — follow it to reach new Emirati specialists in data and AI.',
    image: { src: 'https://images.unsplash.com/photo-1687754715959-41fed2161528?auto=format&fit=crop&w=1200&q=75', alt: 'The Museum of the Future with Arabic calligraphy in Dubai', credit: 'Ahmed Aldaie / Unsplash' },
    likes: 24, comments: 0, shares: 5 },
  { id: 'j3', kind: 'job', org: 'Atlas Logistics', orgType: 'Logistics', logo: 'initials', color: '#f2dfc4', date: '1 week ago',
    text: 'Kick-start your career in supply chain with our paid internship programme.',
    job: { title: 'Operations Intern', place: 'Sharjah', chips: ['INTERNSHIP', 'ENTRY-LEVEL', '3 OPENINGS'], applicants: 48 },
    likes: 30, comments: 9, shares: 6 },
];
