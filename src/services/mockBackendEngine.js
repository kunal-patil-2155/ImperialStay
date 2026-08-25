/* ==========================================================================
   PERSISTENT MOCK REST API ENGINE FOR LUXURY HOTEL MANAGEMENT
   ========================================================================== */

const STORAGE_KEYS = {
  ROOMS: 'gr_api_rooms',
  BOOKINGS: 'gr_api_bookings',
  CUSTOMERS: 'gr_api_customers',
  EMPLOYEES: 'gr_api_employees',
  ATTENDANCE: 'gr_api_attendance',
  LEAVES: 'gr_api_leaves',
  HOUSEKEEPING: 'gr_api_housekeeping',
  MAINTENANCE: 'gr_api_maintenance',
  INVOICES: 'gr_api_invoices',
  RESTAURANT: 'gr_api_restaurant',
  LAUNDRY: 'gr_api_laundry',
};

// Seed Data Initialization
const SEED_ROOMS = [
  {
    id: 'RM-101',
    number: '101',
    floor: '1st Floor',
    category: 'Deluxe Suite',
    price: 350,
    status: 'Available', // Available, Occupied, Reserved, Maintenance, Cleaning
    cleaningStatus: 'Clean', // Clean, Dirty, In Progress, Inspected
    maintenanceStatus: 'Operational',
    amenities: ['King Bed', 'Ocean View', 'Jacuzzi', 'High-Speed Wi-Fi', 'Smart TV', 'Mini Bar'],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600',
    ],
    qrCode: 'QR-RM-101-ROYAL',
  },
  {
    id: 'RM-202',
    number: '202',
    floor: '2nd Floor',
    category: 'Executive Ocean Suite',
    price: 650,
    status: 'Occupied',
    cleaningStatus: 'Inspected',
    maintenanceStatus: 'Operational',
    amenities: ['King Bed', 'Private Balcony', 'Butler Service', 'Expresso Bar', 'Marble Bath'],
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=600',
    ],
    qrCode: 'QR-RM-202-ROYAL',
  },
  {
    id: 'RM-501',
    number: '501',
    floor: '5th Floor',
    category: 'Royal Presidential Suite',
    price: 1850,
    status: 'Occupied',
    cleaningStatus: 'Clean',
    maintenanceStatus: 'Operational',
    amenities: ['Private Infinity Pool', '24/7 Personal Butler', 'Helipad Access', 'Chauffeur Service', 'Grand Piano'],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600',
    ],
    qrCode: 'QR-RM-501-ROYAL',
  },
  {
    id: 'RM-304',
    number: '304',
    floor: '3rd Floor',
    category: 'Garden Villa',
    price: 900,
    status: 'Cleaning',
    cleaningStatus: 'In Progress',
    maintenanceStatus: 'Operational',
    amenities: ['Private Garden', 'Outdoor Rain Shower', 'Fireplace', 'King Canopy Bed'],
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600',
    ],
    qrCode: 'QR-RM-304-ROYAL',
  },
  {
    id: 'RM-405',
    number: '405',
    floor: '4th Floor',
    category: 'Penthouse Panorama',
    price: 2500,
    status: 'Maintenance',
    cleaningStatus: 'Dirty',
    maintenanceStatus: 'Under Repair',
    amenities: ['360 Skyline View', 'Private Elevator', 'Chef Kitchen', 'Wine Cellar'],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600',
    ],
    qrCode: 'QR-RM-405-ROYAL',
  },
];

const SEED_BOOKINGS = [
  {
    id: 'BK-9901',
    bookingNumber: 'GR-2026-9901',
    customerName: 'Lord Henry Cavendish',
    customerEmail: 'guest@grandroyal.com',
    customerPhone: '+44 20 7946 0912',
    roomNumber: '501',
    roomCategory: 'Royal Presidential Suite',
    checkIn: '2026-08-01',
    checkOut: '2026-08-07',
    nights: 6,
    guests: 2,
    totalAmount: 11100,
    paidAmount: 11100,
    paymentStatus: 'Paid', // Paid, Pending, Partial, Refunded
    bookingStatus: 'Checked-In', // Confirmed, Checked-In, Checked-Out, Cancelled
    bookingType: 'Online', // Online, Offline, Walk-in
    specialRequests: 'Chilled Dom Pérignon upon arrival.',
    createdAt: '2026-07-20',
  },
  {
    id: 'BK-9902',
    bookingNumber: 'GR-2026-9902',
    customerName: 'Lady Genevieve Rothschild',
    customerEmail: 'g.rothschild@luxury.com',
    customerPhone: '+1 (212) 555-0199',
    roomNumber: '202',
    roomCategory: 'Executive Ocean Suite',
    checkIn: '2026-08-03',
    checkOut: '2026-08-08',
    nights: 5,
    guests: 1,
    totalAmount: 3250,
    paidAmount: 3250,
    paymentStatus: 'Paid',
    bookingStatus: 'Checked-In',
    bookingType: 'Walk-in',
    specialRequests: 'Feather pillows only.',
    createdAt: '2026-08-03',
  },
  {
    id: 'BK-9903',
    bookingNumber: 'GR-2026-9903',
    customerName: 'Ambassador Akira Tanaka',
    customerEmail: 'a.tanaka@embassy.gov',
    customerPhone: '+81 3 5555 0144',
    roomNumber: '101',
    roomCategory: 'Deluxe Suite',
    checkIn: '2026-08-10',
    checkOut: '2026-08-14',
    nights: 4,
    guests: 2,
    totalAmount: 1400,
    paidAmount: 500,
    paymentStatus: 'Partial',
    bookingStatus: 'Confirmed',
    bookingType: 'Online',
    specialRequests: 'Quiet room on upper floor requested.',
    createdAt: '2026-08-02',
  },
];

const SEED_CUSTOMERS = [
  {
    id: 'CUST-001',
    name: 'Lord Henry Cavendish',
    email: 'guest@grandroyal.com',
    phone: '+44 20 7946 0912',
    nationality: 'British',
    idType: 'Passport',
    idNumber: 'GB-99882211',
    idDocumentUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400',
    photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150',
    membershipTier: 'Platinum VIP', // Platinum VIP, Gold, Silver, Regular
    loyaltyPoints: 12500,
    totalSpent: 48500,
    totalBookings: 14,
    address: 'Mayfair, London, UK',
    notes: 'Prefers high floor suites with ocean views.',
  },
  {
    id: 'CUST-002',
    name: 'Lady Genevieve Rothschild',
    email: 'g.rothschild@luxury.com',
    phone: '+1 (212) 555-0199',
    nationality: 'American',
    idType: 'Aadhaar / SSN',
    idNumber: 'US-4433-2211',
    idDocumentUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    membershipTier: 'Gold VIP',
    loyaltyPoints: 5400,
    totalSpent: 18200,
    totalBookings: 6,
    address: 'Fifth Avenue, New York, USA',
    notes: 'Allergic to gluten.',
  },
];

const SEED_EMPLOYEES = [
  {
    id: 'EMP-101',
    name: 'Sophia Martinez',
    role: 'Receptionist',
    department: 'Front Desk',
    email: 'reception@grandroyal.com',
    phone: '+1 (310) 777-1234',
    salary: 4500,
    status: 'Active',
    joiningDate: '2024-01-15',
    attendancePercent: 98,
    performanceScore: '4.9 / 5.0',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
  },
  {
    id: 'EMP-102',
    name: 'Maria Santos',
    role: 'Housekeeping Supervisor',
    department: 'Housekeeping',
    email: 'housekeeping@grandroyal.com',
    phone: '+1 (310) 333-5566',
    salary: 3800,
    status: 'Active',
    joiningDate: '2023-05-10',
    attendancePercent: 96,
    performanceScore: '4.8 / 5.0',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  },
  {
    id: 'EMP-103',
    name: 'Robert Vance',
    role: 'Chief Engineer',
    department: 'Maintenance',
    email: 'maintenance@grandroyal.com',
    phone: '+1 (310) 222-7788',
    salary: 5200,
    status: 'Active',
    joiningDate: '2022-11-01',
    attendancePercent: 99,
    performanceScore: '5.0 / 5.0',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
  },
];

const SEED_HOUSEKEEPING = [
  {
    id: 'HK-101',
    roomNumber: '304',
    floor: '3rd Floor',
    taskType: 'Deep Clean & Sanitize',
    status: 'In Progress', // Pending, In Progress, Inspected, Completed
    assignedStaff: 'Maria Santos',
    priority: 'High',
    startTime: '10:30 AM',
    notes: 'VIP check-in scheduled at 2:00 PM.',
  },
  {
    id: 'HK-102',
    roomNumber: '405',
    floor: '4th Floor',
    taskType: 'Turn-down Service',
    status: 'Pending',
    assignedStaff: 'Elena Rostova',
    priority: 'Medium',
    startTime: '11:00 AM',
    notes: 'Fresh orchids placement required.',
  },
];

const SEED_MAINTENANCE = [
  {
    id: 'MNT-401',
    equipment: 'Central Air Conditioning Unit 405',
    roomNumber: '405',
    issue: 'Refrigerant sensor warning & low cooling output',
    status: 'Under Repair', // Open, In Progress, Under Repair, Resolved
    priority: 'Urgent',
    assignedEmployee: 'Robert Vance',
    reportedDate: '2026-08-04',
  },
];

const SEED_INVOICES = [
  {
    id: 'INV-8842',
    invoiceNumber: 'INV-2026-8842',
    customerName: 'Lord Henry Cavendish',
    bookingId: 'BK-9901',
    roomNumber: '501',
    subtotal: 11100,
    taxGST: 1998,
    luxuryTax: 555,
    discount: 500,
    grandTotal: 13153,
    paymentMethod: 'UPI / Credit Card',
    status: 'Paid',
    date: '2026-08-01',
  },
];

// Helper to initialize LocalStorage if empty
function initializeDatabase() {
  if (!localStorage.getItem(STORAGE_KEYS.ROOMS)) {
    localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(SEED_ROOMS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(SEED_BOOKINGS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(SEED_CUSTOMERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.EMPLOYEES)) {
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(SEED_EMPLOYEES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.HOUSEKEEPING)) {
    localStorage.setItem(STORAGE_KEYS.HOUSEKEEPING, JSON.stringify(SEED_HOUSEKEEPING));
  }
  if (!localStorage.getItem(STORAGE_KEYS.MAINTENANCE)) {
    localStorage.setItem(STORAGE_KEYS.MAINTENANCE, JSON.stringify(SEED_MAINTENANCE));
  }
  if (!localStorage.getItem(STORAGE_KEYS.INVOICES)) {
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(SEED_INVOICES));
  }
}

initializeDatabase();

// Generic helper for async mock REST operations
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockBackendAPI = {
  // Generic CRUD Getter
  async getCollection(key) {
    await delay();
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  // Generic Item Saver / Updater
  async saveItem(key, item) {
    await delay();
    const collection = await this.getCollection(key);
    const index = collection.findIndex((i) => i.id === item.id);
    let updated;
    if (index >= 0) {
      collection[index] = { ...collection[index], ...item };
      updated = collection;
    } else {
      updated = [item, ...collection];
    }
    localStorage.setItem(key, JSON.stringify(updated));
    return item;
  },

  // Generic Item Deleter
  async deleteItem(key, id) {
    await delay();
    const collection = await this.getCollection(key);
    const filtered = collection.filter((i) => i.id !== id);
    localStorage.setItem(key, JSON.stringify(filtered));
    return { success: true, id };
  },

  // Specific helper services
  STORAGE_KEYS,
};
