export interface Skill {
  id: string;
  name: string;
  category: string;
}

export const skills: Skill[] = [
  // Technical Skills
  { id: 'welding', name: 'Welding', category: 'Technical' },
  { id: 'plumbing', name: 'Plumbing', category: 'Technical' },
  { id: 'electrical', name: 'Electrical Work', category: 'Technical' },
  { id: 'carpentry', name: 'Carpentry', category: 'Technical' },
  { id: 'masonry', name: 'Masonry', category: 'Technical' },
  { id: 'painting', name: 'Painting', category: 'Technical' },
  { id: 'ac-repair', name: 'AC Repair', category: 'Technical' },
  { id: 'auto-mechanic', name: 'Auto Mechanic', category: 'Technical' },
  { id: 'two-wheeler-repair', name: 'Two-Wheeler Repair', category: 'Technical' },
  { id: 'mobile-repair', name: 'Mobile Phone Repair', category: 'Technical' },
  
  // Driving Skills
  { id: 'two-wheeler', name: 'Two-Wheeler Driving', category: 'Driving' },
  { id: 'four-wheeler', name: 'Four-Wheeler Driving', category: 'Driving' },
  { id: 'heavy-vehicle', name: 'Heavy Vehicle Driving', category: 'Driving' },
  { id: 'auto-rickshaw', name: 'Auto-Rickshaw Driving', category: 'Driving' },
  
  // Service Skills
  { id: 'cooking', name: 'Cooking', category: 'Service' },
  { id: 'cleaning', name: 'Cleaning', category: 'Service' },
  { id: 'tailoring', name: 'Tailoring', category: 'Service' },
  { id: 'beauty-parlour', name: 'Beauty Parlour', category: 'Service' },
  { id: 'security', name: 'Security Guard Training', category: 'Service' },
  { id: 'customer-service', name: 'Customer Service', category: 'Service' },
  
  // Computer & Digital
  { id: 'basic-computer', name: 'Basic Computer', category: 'Digital' },
  { id: 'data-entry', name: 'Data Entry', category: 'Digital' },
  { id: 'ms-office', name: 'MS Office', category: 'Digital' },
  { id: 'smartphone', name: 'Smartphone Usage', category: 'Digital' },
  
  // Soft Skills
  { id: 'communication', name: 'Communication', category: 'Soft Skills' },
  { id: 'english-basic', name: 'Basic English', category: 'Soft Skills' },
  { id: 'hindi-fluent', name: 'Hindi (Fluent)', category: 'Soft Skills' },
  { id: 'team-work', name: 'Team Work', category: 'Soft Skills' },
  { id: 'time-management', name: 'Time Management', category: 'Soft Skills' },
  
  // Physical Skills
  { id: 'physical-fitness', name: 'Physical Fitness', category: 'Physical' },
  { id: 'lifting-heavy', name: 'Heavy Lifting', category: 'Physical' },
];

export const skillCategories = ['Technical', 'Driving', 'Service', 'Digital', 'Soft Skills', 'Physical'];
