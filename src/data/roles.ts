export interface Role {
  id: string;
  title: string;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  salaryRange: { min: number; max: number };
  demand: 'High' | 'Medium' | 'Low';
}

export const roles: Role[] = [
  {
    id: 'delivery-executive',
    title: 'Delivery Executive',
    description: 'Deliver packages, food, and goods to customers using two-wheelers. Work with companies like Swiggy, Zomato, Amazon, or Flipkart.',
    responsibilities: [
      'Pick up orders from restaurants or warehouses',
      'Deliver orders to customers on time',
      'Handle cash and digital payments',
      'Maintain delivery records on mobile app',
      'Ensure goods are delivered in good condition'
    ],
    requiredSkills: ['two-wheeler', 'smartphone', 'communication', 'time-management', 'physical-fitness'],
    salaryRange: { min: 15000, max: 25000 },
    demand: 'High'
  },
  {
    id: 'cab-driver',
    title: 'Cab Driver',
    description: 'Drive passengers safely to their destinations. Work with Ola, Uber, or as a private driver.',
    responsibilities: [
      'Drive passengers safely to destinations',
      'Maintain vehicle cleanliness',
      'Navigate using GPS apps',
      'Handle payments via app or cash',
      'Provide good customer service'
    ],
    requiredSkills: ['four-wheeler', 'smartphone', 'communication', 'customer-service', 'english-basic'],
    salaryRange: { min: 20000, max: 35000 },
    demand: 'High'
  },
  {
    id: 'electrician',
    title: 'Electrician',
    description: 'Install, maintain, and repair electrical wiring and equipment in homes and buildings.',
    responsibilities: [
      'Install electrical wiring and fixtures',
      'Repair faulty electrical equipment',
      'Read electrical diagrams',
      'Ensure safety compliance',
      'Maintain electrical systems'
    ],
    requiredSkills: ['electrical', 'basic-computer', 'communication', 'physical-fitness', 'team-work'],
    salaryRange: { min: 18000, max: 35000 },
    demand: 'High'
  },
  {
    id: 'plumber',
    title: 'Plumber',
    description: 'Install and repair pipes, fixtures, and plumbing systems in residential and commercial buildings.',
    responsibilities: [
      'Install pipes and plumbing fixtures',
      'Repair leaks and blockages',
      'Read blueprints and building codes',
      'Maintain plumbing systems',
      'Handle emergency repairs'
    ],
    requiredSkills: ['plumbing', 'communication', 'physical-fitness', 'team-work', 'time-management'],
    salaryRange: { min: 15000, max: 30000 },
    demand: 'Medium'
  },
  {
    id: 'ac-technician',
    title: 'AC Technician',
    description: 'Install, service, and repair air conditioning units for homes and offices.',
    responsibilities: [
      'Install AC units',
      'Service and clean AC systems',
      'Diagnose and repair faults',
      'Handle refrigerant safely',
      'Provide maintenance services'
    ],
    requiredSkills: ['ac-repair', 'electrical', 'customer-service', 'physical-fitness', 'smartphone'],
    salaryRange: { min: 18000, max: 35000 },
    demand: 'High'
  },
  {
    id: 'security-guard',
    title: 'Security Guard',
    description: 'Protect property and people by monitoring premises and controlling access.',
    responsibilities: [
      'Monitor premises via patrols and cameras',
      'Control entry and exit points',
      'Respond to emergencies',
      'Maintain visitor logs',
      'Report incidents to management'
    ],
    requiredSkills: ['security', 'communication', 'physical-fitness', 'hindi-fluent', 'time-management'],
    salaryRange: { min: 12000, max: 20000 },
    demand: 'High'
  },
  {
    id: 'warehouse-worker',
    title: 'Warehouse Worker',
    description: 'Handle goods in warehouses including loading, unloading, and organizing inventory.',
    responsibilities: [
      'Load and unload goods',
      'Organize inventory in warehouse',
      'Pick and pack orders',
      'Operate basic equipment',
      'Maintain cleanliness'
    ],
    requiredSkills: ['lifting-heavy', 'physical-fitness', 'team-work', 'basic-computer', 'time-management'],
    salaryRange: { min: 12000, max: 22000 },
    demand: 'High'
  },
  {
    id: 'house-helper',
    title: 'House Helper / Domestic Worker',
    description: 'Assist with household tasks including cleaning, cooking, and general maintenance.',
    responsibilities: [
      'Clean and maintain household',
      'Assist with cooking',
      'Do laundry and ironing',
      'Run errands',
      'Care for elderly or children if needed'
    ],
    requiredSkills: ['cleaning', 'cooking', 'communication', 'time-management', 'hindi-fluent'],
    salaryRange: { min: 10000, max: 18000 },
    demand: 'Medium'
  },
  {
    id: 'auto-mechanic',
    title: 'Auto Mechanic',
    description: 'Repair and maintain automobiles including cars and trucks.',
    responsibilities: [
      'Diagnose vehicle problems',
      'Repair and replace parts',
      'Perform routine maintenance',
      'Test vehicle systems',
      'Keep records of repairs'
    ],
    requiredSkills: ['auto-mechanic', 'physical-fitness', 'communication', 'team-work', 'basic-computer'],
    salaryRange: { min: 15000, max: 30000 },
    demand: 'Medium'
  },
  {
    id: 'data-entry-operator',
    title: 'Data Entry Operator',
    description: 'Enter and manage data in computer systems for various organizations.',
    responsibilities: [
      'Enter data accurately into systems',
      'Verify data for accuracy',
      'Maintain databases',
      'Generate reports',
      'Handle confidential information'
    ],
    requiredSkills: ['data-entry', 'basic-computer', 'ms-office', 'english-basic', 'time-management'],
    salaryRange: { min: 12000, max: 20000 },
    demand: 'Medium'
  },
  {
    id: 'salon-beautician',
    title: 'Salon Beautician',
    description: 'Provide beauty and grooming services including hair styling, makeup, and skin care.',
    responsibilities: [
      'Provide hair styling services',
      'Apply makeup and beauty treatments',
      'Perform skin care treatments',
      'Advise clients on beauty products',
      'Maintain hygiene standards'
    ],
    requiredSkills: ['beauty-parlour', 'customer-service', 'communication', 'english-basic', 'time-management'],
    salaryRange: { min: 12000, max: 25000 },
    demand: 'Medium'
  },
  {
    id: 'tailor',
    title: 'Tailor',
    description: 'Design, alter, and repair clothing items for customers.',
    responsibilities: [
      'Take customer measurements',
      'Cut fabric according to patterns',
      'Sew and stitch garments',
      'Alter existing clothing',
      'Maintain sewing equipment'
    ],
    requiredSkills: ['tailoring', 'customer-service', 'communication', 'time-management', 'hindi-fluent'],
    salaryRange: { min: 12000, max: 25000 },
    demand: 'Low'
  }
];
