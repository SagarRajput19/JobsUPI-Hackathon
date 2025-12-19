export interface Job {
  id: string;
  title: string;
  roleId: string;
  company: string;
  location: string;
  salary: { min: number; max: number };
  type: 'Full-time' | 'Part-time' | 'Contract';
  posted: string;
}

export const jobs: Job[] = [
  // Delivery Executive Jobs
  {
    id: 'job-1',
    title: 'Delivery Partner',
    roleId: 'delivery-executive',
    company: 'Swiggy',
    location: 'Bengaluru, Karnataka',
    salary: { min: 18000, max: 25000 },
    type: 'Full-time',
    posted: '2 days ago'
  },
  {
    id: 'job-2',
    title: 'Delivery Executive',
    roleId: 'delivery-executive',
    company: 'Zomato',
    location: 'Mumbai, Maharashtra',
    salary: { min: 16000, max: 24000 },
    type: 'Full-time',
    posted: '1 day ago'
  },
  {
    id: 'job-3',
    title: 'Amazon Flex Driver',
    roleId: 'delivery-executive',
    company: 'Amazon India',
    location: 'Delhi NCR',
    salary: { min: 15000, max: 22000 },
    type: 'Part-time',
    posted: '3 days ago'
  },
  
  // Cab Driver Jobs
  {
    id: 'job-4',
    title: 'Driver Partner',
    roleId: 'cab-driver',
    company: 'Ola',
    location: 'Hyderabad, Telangana',
    salary: { min: 22000, max: 35000 },
    type: 'Full-time',
    posted: '1 day ago'
  },
  {
    id: 'job-5',
    title: 'Uber Driver Partner',
    roleId: 'cab-driver',
    company: 'Uber India',
    location: 'Chennai, Tamil Nadu',
    salary: { min: 20000, max: 32000 },
    type: 'Full-time',
    posted: '2 days ago'
  },
  
  // Electrician Jobs
  {
    id: 'job-6',
    title: 'Residential Electrician',
    roleId: 'electrician',
    company: 'Urban Company',
    location: 'Bengaluru, Karnataka',
    salary: { min: 20000, max: 30000 },
    type: 'Full-time',
    posted: '4 days ago'
  },
  {
    id: 'job-7',
    title: 'Industrial Electrician',
    roleId: 'electrician',
    company: 'Tata Projects',
    location: 'Pune, Maharashtra',
    salary: { min: 25000, max: 35000 },
    type: 'Full-time',
    posted: '1 week ago'
  },
  
  // AC Technician Jobs
  {
    id: 'job-8',
    title: 'AC Service Technician',
    roleId: 'ac-technician',
    company: 'Urban Company',
    location: 'Mumbai, Maharashtra',
    salary: { min: 20000, max: 30000 },
    type: 'Full-time',
    posted: '3 days ago'
  },
  {
    id: 'job-9',
    title: 'HVAC Technician',
    roleId: 'ac-technician',
    company: 'Blue Star Ltd',
    location: 'Delhi NCR',
    salary: { min: 22000, max: 35000 },
    type: 'Full-time',
    posted: '5 days ago'
  },
  
  // Security Guard Jobs
  {
    id: 'job-10',
    title: 'Security Officer',
    roleId: 'security-guard',
    company: 'G4S India',
    location: 'Bengaluru, Karnataka',
    salary: { min: 15000, max: 20000 },
    type: 'Full-time',
    posted: '1 day ago'
  },
  {
    id: 'job-11',
    title: 'Mall Security Guard',
    roleId: 'security-guard',
    company: 'Phoenix Mills',
    location: 'Mumbai, Maharashtra',
    salary: { min: 14000, max: 18000 },
    type: 'Full-time',
    posted: '2 days ago'
  },
  
  // Warehouse Worker Jobs
  {
    id: 'job-12',
    title: 'Warehouse Associate',
    roleId: 'warehouse-worker',
    company: 'Flipkart',
    location: 'Bengaluru, Karnataka',
    salary: { min: 15000, max: 22000 },
    type: 'Full-time',
    posted: '1 day ago'
  },
  {
    id: 'job-13',
    title: 'Picker/Packer',
    roleId: 'warehouse-worker',
    company: 'Amazon India',
    location: 'Hyderabad, Telangana',
    salary: { min: 14000, max: 20000 },
    type: 'Full-time',
    posted: '3 days ago'
  },
  
  // Plumber Jobs
  {
    id: 'job-14',
    title: 'Plumbing Technician',
    roleId: 'plumber',
    company: 'Urban Company',
    location: 'Delhi NCR',
    salary: { min: 18000, max: 28000 },
    type: 'Full-time',
    posted: '4 days ago'
  },
  
  // Data Entry Jobs
  {
    id: 'job-15',
    title: 'Data Entry Executive',
    roleId: 'data-entry-operator',
    company: 'TCS',
    location: 'Chennai, Tamil Nadu',
    salary: { min: 15000, max: 20000 },
    type: 'Full-time',
    posted: '2 days ago'
  },
  
  // Auto Mechanic Jobs
  {
    id: 'job-16',
    title: 'Automobile Technician',
    roleId: 'auto-mechanic',
    company: 'Maruti Suzuki',
    location: 'Gurgaon, Haryana',
    salary: { min: 18000, max: 28000 },
    type: 'Full-time',
    posted: '1 week ago'
  },
  
  // House Helper Jobs
  {
    id: 'job-17',
    title: 'House Keeping Staff',
    roleId: 'house-helper',
    company: 'Taj Hotels',
    location: 'Mumbai, Maharashtra',
    salary: { min: 12000, max: 18000 },
    type: 'Full-time',
    posted: '3 days ago'
  },
  
  // Beautician Jobs
  {
    id: 'job-18',
    title: 'Beauty Therapist',
    roleId: 'salon-beautician',
    company: 'Lakme Salon',
    location: 'Bengaluru, Karnataka',
    salary: { min: 15000, max: 25000 },
    type: 'Full-time',
    posted: '5 days ago'
  }
];
