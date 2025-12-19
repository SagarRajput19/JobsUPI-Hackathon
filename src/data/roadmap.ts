export interface RoadmapStep {
  id: string;
  skillId: string;
  title: string;
  description: string;
  duration: string;
  resources: string[];
}

export const roadmapSteps: Record<string, RoadmapStep[]> = {
  'electrical': [
    {
      id: 'elec-1',
      skillId: 'electrical',
      title: 'Learn Basic Electrical Safety',
      description: 'Understand safety procedures, PPE usage, and basic electrical hazards.',
      duration: '1 week',
      resources: ['Safety handbook', 'Online tutorials']
    },
    {
      id: 'elec-2',
      skillId: 'electrical',
      title: 'Understand Electrical Circuits',
      description: 'Learn about voltage, current, resistance, and basic circuit diagrams.',
      duration: '2 weeks',
      resources: ['Circuit diagrams guide', 'Practice exercises']
    },
    {
      id: 'elec-3',
      skillId: 'electrical',
      title: 'Practice Wiring Techniques',
      description: 'Learn to wire switches, sockets, and basic lighting fixtures.',
      duration: '3 weeks',
      resources: ['Wiring manual', 'Hands-on practice']
    },
    {
      id: 'elec-4',
      skillId: 'electrical',
      title: 'Get Certified',
      description: 'Complete ITI certification or equivalent electrical training.',
      duration: '6 months',
      resources: ['ITI course', 'Certification exam']
    }
  ],
  'plumbing': [
    {
      id: 'plumb-1',
      skillId: 'plumbing',
      title: 'Learn Pipe Types and Materials',
      description: 'Understand different pipe materials - PVC, copper, GI pipes.',
      duration: '1 week',
      resources: ['Plumbing handbook', 'Material samples']
    },
    {
      id: 'plumb-2',
      skillId: 'plumbing',
      title: 'Master Basic Tools',
      description: 'Learn to use pipe cutters, wrenches, and soldering equipment.',
      duration: '2 weeks',
      resources: ['Tool guide', 'Practice sessions']
    },
    {
      id: 'plumb-3',
      skillId: 'plumbing',
      title: 'Practice Leak Repairs',
      description: 'Learn common leak repair techniques and joint sealing.',
      duration: '2 weeks',
      resources: ['Repair manual', 'Practical training']
    }
  ],
  'ac-repair': [
    {
      id: 'ac-1',
      skillId: 'ac-repair',
      title: 'Understand AC Components',
      description: 'Learn about compressors, condensers, evaporators, and refrigerants.',
      duration: '2 weeks',
      resources: ['AC manual', 'Component diagrams']
    },
    {
      id: 'ac-2',
      skillId: 'ac-repair',
      title: 'Learn Installation Process',
      description: 'Understand proper AC installation including mounting and piping.',
      duration: '3 weeks',
      resources: ['Installation guide', 'Video tutorials']
    },
    {
      id: 'ac-3',
      skillId: 'ac-repair',
      title: 'Troubleshooting Skills',
      description: 'Learn to diagnose common AC problems and their solutions.',
      duration: '3 weeks',
      resources: ['Troubleshooting guide', 'Case studies']
    }
  ],
  'smartphone': [
    {
      id: 'phone-1',
      skillId: 'smartphone',
      title: 'Basic Phone Operations',
      description: 'Learn making calls, sending messages, and using contacts.',
      duration: '3 days',
      resources: ['Phone guide', 'Practice exercises']
    },
    {
      id: 'phone-2',
      skillId: 'smartphone',
      title: 'Using Apps',
      description: 'Learn to download, install, and use common apps.',
      duration: '1 week',
      resources: ['App tutorials', 'Play Store guide']
    },
    {
      id: 'phone-3',
      skillId: 'smartphone',
      title: 'Navigation Apps',
      description: 'Learn to use Google Maps for navigation.',
      duration: '3 days',
      resources: ['Maps tutorial', 'Practice routes']
    }
  ],
  'basic-computer': [
    {
      id: 'comp-1',
      skillId: 'basic-computer',
      title: 'Computer Basics',
      description: 'Learn to turn on/off, use mouse and keyboard.',
      duration: '1 week',
      resources: ['Computer basics course', 'Practice sessions']
    },
    {
      id: 'comp-2',
      skillId: 'basic-computer',
      title: 'File Management',
      description: 'Learn to create, save, and organize files and folders.',
      duration: '1 week',
      resources: ['File management guide', 'Exercises']
    },
    {
      id: 'comp-3',
      skillId: 'basic-computer',
      title: 'Internet Basics',
      description: 'Learn to browse internet and use email.',
      duration: '1 week',
      resources: ['Internet guide', 'Email setup']
    }
  ],
  'english-basic': [
    {
      id: 'eng-1',
      skillId: 'english-basic',
      title: 'Basic Vocabulary',
      description: 'Learn common English words used in workplace.',
      duration: '2 weeks',
      resources: ['Vocabulary list', 'Flashcards']
    },
    {
      id: 'eng-2',
      skillId: 'english-basic',
      title: 'Simple Sentences',
      description: 'Learn to form basic sentences for communication.',
      duration: '2 weeks',
      resources: ['Sentence patterns', 'Practice exercises']
    },
    {
      id: 'eng-3',
      skillId: 'english-basic',
      title: 'Workplace Phrases',
      description: 'Learn common phrases used in job settings.',
      duration: '1 week',
      resources: ['Phrase guide', 'Role-play exercises']
    }
  ],
  'customer-service': [
    {
      id: 'cs-1',
      skillId: 'customer-service',
      title: 'Communication Basics',
      description: 'Learn polite communication and active listening.',
      duration: '1 week',
      resources: ['Communication guide', 'Role-play']
    },
    {
      id: 'cs-2',
      skillId: 'customer-service',
      title: 'Handling Complaints',
      description: 'Learn to handle customer complaints professionally.',
      duration: '1 week',
      resources: ['Complaint handling guide', 'Scenarios']
    }
  ],
  'data-entry': [
    {
      id: 'de-1',
      skillId: 'data-entry',
      title: 'Typing Practice',
      description: 'Improve typing speed and accuracy.',
      duration: '2 weeks',
      resources: ['Typing software', 'Daily practice']
    },
    {
      id: 'de-2',
      skillId: 'data-entry',
      title: 'Spreadsheet Basics',
      description: 'Learn Excel basics for data entry.',
      duration: '2 weeks',
      resources: ['Excel tutorials', 'Practice files']
    }
  ],
  'security': [
    {
      id: 'sec-1',
      skillId: 'security',
      title: 'Security Protocols',
      description: 'Learn basic security protocols and procedures.',
      duration: '1 week',
      resources: ['Security manual', 'Training videos']
    },
    {
      id: 'sec-2',
      skillId: 'security',
      title: 'Emergency Response',
      description: 'Learn emergency handling and first aid basics.',
      duration: '1 week',
      resources: ['Emergency guide', 'First aid training']
    }
  ]
};

export const getStepsForSkills = (skillIds: string[]): RoadmapStep[] => {
  const steps: RoadmapStep[] = [];
  skillIds.forEach(skillId => {
    if (roadmapSteps[skillId]) {
      steps.push(...roadmapSteps[skillId]);
    }
  });
  return steps;
};
