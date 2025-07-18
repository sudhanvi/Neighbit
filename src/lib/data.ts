import type { Complaint, Notice, Vendor, User, Society, LocalService } from './types';
import { Shirt, UtensilsCrossed, Milk, Car, Wifi } from 'lucide-react';

export const user: User = {
    name: 'Jane Doe',
    avatar: 'https://placehold.co/100x100.png'
};

export const society: Society = {
    name: 'Serene Gardens',
    address: '123 Green Valley, Meadowshire'
};

export const complaints: Complaint[] = [
  {
    id: 'COM-001',
    residentName: 'John Smith',
    flatNumber: 'A-101',
    title: 'Water Leakage in Kitchen',
    description: 'There is a constant water leakage from the kitchen sink pipe. It needs immediate attention.',
    category: 'Water',
    status: 'In Progress',
    date: '2024-07-22',
  },
  {
    id: 'COM-002',
    residentName: 'Maria Garcia',
    flatNumber: 'B-204',
    title: 'No power in the bedroom',
    description: 'The main power socket in the master bedroom is not working.',
    category: 'Electricity',
    status: 'Pending',
    date: '2024-07-21',
  },
  {
    id: 'COM-003',
    residentName: 'Chen Wei',
    flatNumber: 'C-301',
    title: 'Stray dogs menace',
    description: 'A group of stray dogs is causing nuisance in the C-wing parking area.',
    category: 'Security',
    status: 'Resolved',
    date: '2024-07-20',
  },
   {
    id: 'COM-004',
    residentName: 'Fatima Al-Sayed',
    flatNumber: 'A-405',
    title: 'Garbage not collected',
    description: 'The garbage has not been collected from our floor for two days.',
    category: 'Garbage',
    status: 'Closed',
    date: '2024-07-19',
  },
];

export const vendors: Vendor[] = [
  {
    id: 'VEN-01',
    name: 'Fresh Farms Daily',
    category: 'Milk',
    image: 'https://placehold.co/400x300.png',
    'data-ai-hint': 'milk delivery',
    isVerified: true,
    rating: 4.8,
  },
  {
    id: 'VEN-02',
    name: 'Green Grocers',
    category: 'Vegetables',
    image: 'https://placehold.co/400x300.png',
    'data-ai-hint': 'vegetable stand',
    isVerified: true,
    rating: 4.5,
  },
  {
    id: 'VEN-03',
    name: 'QuickPlumb',
    category: 'Plumber',
    image: 'https://placehold.co/400x300.png',
    'data-ai-hint': 'plumbing tools',
    isVerified: false,
    rating: 4.2,
  },
  {
    id: 'VEN-04',
    name: 'Sparkle Electricians',
    category: 'Electrician',
    image: 'https://placehold.co/400x300.png',
    'data-ai-hint': 'electrical tools',
    isVerified: true,
    rating: 4.9,
  },
  {
    id: 'VEN-05',
    name: 'Daily Needs Store',
    category: 'Groceries',
    image: 'https://placehold.co/400x300.png',
    'data-ai-hint': 'grocery aisle',
    isVerified: false,
    rating: 4.0,
  },
  {
    id: 'VEN-06',
    name: 'Spotless Cleaners',
    category: 'Cleaning',
    image: 'https://placehold.co/400x300.png',
    'data-ai-hint': 'cleaning supplies',
    isVerified: true,
    rating: 4.7,
  },
];


export const notices: Notice[] = [
    {
        id: 'NOT-01',
        title: 'Monthly Maintenance Bill Payment',
        content: 'Dear Residents, please note that the monthly maintenance bill is due on the 5th of August. Kindly pay on time to avoid late fees.',
        date: '2024-07-28',
        author: 'Admin Office',
    },
    {
        id: 'NOT-02',
        title: 'Swimming Pool Closed for Cleaning',
        content: 'The society swimming pool will be closed for annual maintenance and cleaning from August 1st to August 3rd.',
        date: '2024-07-27',
        author: 'Admin Office',
    },
     {
        id: 'NOT-03',
        title: 'Independence Day Celebration',
        content: 'Join us for the Independence Day flag hoisting ceremony on August 15th at 9:00 AM in the society garden.',
        date: '2024-07-26',
        author: 'Cultural Committee',
    }
];

export const localServices: LocalService[] = [
    {
        id: 'LS-01',
        name: 'Press / Ironing',
        providerName: 'Ramu Kaka',
        phone: '+91 98765 43210',
        description: 'Daily clothes ironing service. Pickup from and delivery to your doorstep.',
        icon: Shirt,
    },
    {
        id: 'LS-02',
        name: 'Tiffin Service',
        providerName: 'Annapurna Tiffins',
        phone: '+91 98765 43211',
        description: 'Homely and healthy meals for lunch and dinner. Monthly subscription available.',
        icon: UtensilsCrossed,
    },
    {
        id: 'LS-03',
        name: 'Milk Delivery',
        providerName: 'Gopal Dairy',
        phone: '+91 98765 43212',
        description: 'Fresh milk and other dairy products delivered every morning.',
        icon: Milk,
    },
    {
        id: 'LS-04',
        name: 'Car Wash',
        providerName: 'Ravi Car Cleaning',
        phone: '+91 98765 43213',
        description: 'Daily and weekly car cleaning services for sedans, hatchbacks, and SUVs.',
        icon: Car,
    },
];
