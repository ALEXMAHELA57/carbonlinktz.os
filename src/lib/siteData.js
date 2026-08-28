export const CATEGORIES = {
  environment: { label: 'Environment', color: 'c-environment' },
  carbon: { label: 'Carbon Market', color: 'c-carbon' },
  agriculture: { label: 'Agriculture', color: 'c-agriculture' },
  wash: { label: 'WASH', color: 'c-wash' },
  health: { label: 'Health', color: 'c-health' },
  safety: { label: 'Occupational Safety', color: 'c-safety' },
  gender: { label: 'Gender & Inclusion', color: 'c-gender' },
  waste: { label: 'Waste Mgmt', color: 'c-waste' },
  research: { label: 'Research', color: 'c-research' },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'programs', label: 'Our Programs' },
  { id: 'projects', label: 'Projects & Research' },
  { id: 'news', label: 'News & Updates' },
  { id: 'involve', label: 'Get Involved' },
  { id: 'contact', label: 'Contact Us' },
];

export const STATS = [
  { icon: 'Users', num: '25+', label: 'Communities Reached' },
  { icon: 'Target', num: '40+', label: 'Projects Implemented' },
  { icon: 'BookOpen', num: '1,500+', label: 'People Trained' },
  { icon: 'FlaskConical', num: '15+', label: 'Research Projects' },
  { icon: 'MapPin', num: '20+', label: 'Regions Reached' },
  { icon: 'Sprout', num: '10+', label: 'Carbon & Community Initiatives' },
];

export const PROGRAMS = [
  { icon: 'Leaf', color: '#1F5C3D', title: 'Environment Conservation', desc: 'Protecting ecosystems and promoting sustainability across forests, land and water resources.' },
  { icon: 'Globe', color: '#163C2A', title: 'Climate Change & Carbon Markets', desc: 'Linking local communities to the global voluntary carbon market and building climate resilience.' },
  { icon: 'Sprout', color: '#4B8B3B', title: 'Climate-Smart Agriculture', desc: 'Sustainable farming practices for food and nutrition security in a changing climate.' },
  { icon: 'Droplet', color: '#1E86C7', title: 'WASH & Public Health', desc: 'Expanding access to clean water, sanitation and hygiene, and community health education.' },
  { icon: 'HardHat', color: '#8A6D2E', title: 'Occupational Health & Safety', desc: 'Risk assessment and safety monitoring to safeguard workers and communities at their workplaces.' },
  { icon: 'Users', color: '#7A4C9C', title: 'Gender & Inclusive Development', desc: 'Advocacy for gender equality and inclusive access to resources and opportunity.' },
  { icon: 'Recycle', color: '#2F8132', title: 'Sustainable Waste Management', desc: 'Leveraging resources efficiently and reducing environmental impact through better waste practice.' },
  { icon: 'BookOpen', color: '#2E5E73', title: 'Research & Capacity Building', desc: 'Technical capacity building and applied research to strengthen sustainable resource utilization.' },
];

export const VALUES = [
  { num: '01', title: 'Teamwork', def: 'Achieving together' },
  { num: '02', title: 'Accountability', def: 'Earning trust with clients, donors and resources' },
  { num: '03', title: 'Responsibility', def: 'Owning the outcome of every activity' },
  { num: '04', title: 'Inclusion', def: 'Welcoming all, regardless of background' },
  { num: '05', title: 'Respect', def: 'For humanity' },
  { num: '06', title: 'Fairness for All', def: "Providing what's best and needed" },
  { num: '07', title: 'Hardworking', def: 'Driving results on time' },
];

export const OBJECTIVES = [
  'Build technical knowledge and skills for resource management',
  'Link projects, research and ecosystem actors through digital platforms',
  'Promote efficient, sustainable waste management',
  'Safeguard worker and community health & safety',
  'Connect communities to the global voluntary carbon market',
  'Advance community health education and disease prevention',
  'Expand access to clean water, sanitation and hygiene',
];

// Team members now come from Supabase (see src/lib/team.js) so they can be
// managed from /admin without touching code.

export const REGIONS = [
  'Iringa Region',
  'Mbeya Region',
  'Morogoro Region',
  'Ruvuma Region',
  'Njombe Region',
  'Dodoma Region',
  'Dar es Salaam Region',
  'Other',
];
