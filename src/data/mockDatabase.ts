import { Parent, Child, DeliveryStaff, School, LunchboxOrder, Notification, Payment, User, Caterer, MenuItem, Poll, Feedback } from '../types';

// Mock Database - In real implementation, this would be replaced with actual database calls

export const mockUsers: User[] = [
  {
    id: 'admin-1',
    username: 'admin',
    email: 'admin@lunchbox.com',
    phone: '+91-9999999999',
    password: 'admin123',
    userType: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
    loyaltyPoints: 0
  }
];

export const mockParents: Parent[] = [
  {
    id: 'parent-1',
    username: 'rajesh_sharma',
    email: 'rajesh@gmail.com',
    phone: '+91-9876543210',
    password: 'parent123',
    userType: 'parent',
    createdAt: '2024-01-15T00:00:00Z',
    houseNo: '123A',
    locationName: 'Koramangala',
    cityName: 'Bangalore',
    latitude: 12.9352,
    longitude: 77.6245,
    address: '123A, 5th Block, Koramangala, Bangalore - 560095',
    noOfChildren: 2,
    children: [],
    loyaltyPoints: 150,
    isFirstLogin: false
  },
  {
    id: 'parent-2',
    username: 'priya_patel',
    email: 'priya@gmail.com',
    phone: '+91-9876543211',
    password: 'parent123',
    userType: 'parent',
    createdAt: '2024-01-20T00:00:00Z',
    houseNo: '456B',
    locationName: 'Indiranagar',
    cityName: 'Bangalore',
    latitude: 12.9719,
    longitude: 77.6413,
    address: '456B, 2nd Cross, Indiranagar, Bangalore - 560038',
    noOfChildren: 1,
    children: [],
    loyaltyPoints: 75,
    isFirstLogin: false
  }
];

export const mockChildren: Child[] = [
  {
    id: 'child-1',
    name: 'Aarav Sharma',
    parentId: 'parent-1',
    schoolName: 'Delhi Public School',
    schoolId: 'school-1',
    class: '5th Grade',
    allergies: ['nuts', 'dairy'],
    preferences: ['vegetarian', 'no-spicy'],
    age: 10
  },
  {
    id: 'child-2',
    name: 'Kavya Sharma',
    parentId: 'parent-1',
    schoolName: 'Delhi Public School',
    schoolId: 'school-1',
    class: '3rd Grade',
    allergies: [],
    preferences: ['vegetarian'],
    age: 8
  },
  {
    id: 'child-3',
    name: 'Arjun Patel',
    parentId: 'parent-2',
    schoolName: 'Kendriya Vidyalaya',
    schoolId: 'school-2',
    class: '7th Grade',
    allergies: ['gluten'],
    preferences: ['non-vegetarian'],
    age: 12
  }
];

export const mockDeliveryStaff: DeliveryStaff[] = [
  {
    id: 'delivery-1',
    username: 'ramesh_delivery',
    name: 'Ramesh Kumar',
    email: 'ramesh@dabbawala.com',
    phone: '+91-9876543212',
    password: 'delivery123',
    userType: 'delivery',
    createdAt: '2024-01-10T00:00:00Z',
    activeSince: '2024-01-10',
    isActive: true,
    currentStatus: 'available',
    address: '789C, BTM Layout, Bangalore - 560076',
    latitude: 12.9166,
    longitude: 77.6101,
    serviceArea: ['Koramangala', 'BTM', 'Jayanagar'],
    vehicleType: 'Bike',
    vehicleNumber: 'KA-05-MN-1234',
    rating: 4.8,
    totalDeliveries: 1250,
    isFirstLogin: false
  },
  {
    id: 'delivery-2',
    username: 'suresh_delivery',
    name: 'Suresh Patil',
    email: 'suresh@dabbawala.com',
    phone: '+91-9876543213',
    password: 'delivery123',
    userType: 'delivery',
    createdAt: '2024-01-12T00:00:00Z',
    activeSince: '2024-01-12',
    isActive: true,
    currentStatus: 'busy',
    address: '321D, Indiranagar, Bangalore - 560038',
    latitude: 12.9784,
    longitude: 77.6408,
    serviceArea: ['Indiranagar', 'Whitefield', 'Marathahalli'],
    vehicleType: 'Bike',
    vehicleNumber: 'KA-03-AB-5678',
    rating: 4.9,
    totalDeliveries: 980,
    isFirstLogin: false
  }
];

export const mockSchools: School[] = [
  {
    id: 'school-1',
    username: 'dps_koramangala',
    schoolName: 'Delhi Public School',
    schoolId: 'DPS001',
    email: 'admin@dpskoramangala.com',
    phone: '+91-9876543214',
    password: 'school123',
    userType: 'school',
    createdAt: '2024-01-05T00:00:00Z',
    address: 'Plot No. 50, Koramangala, Bangalore - 560095',
    latitude: 12.9279,
    longitude: 77.6271,
    classes: ['1st Grade', '2nd Grade', '3rd Grade', '4th Grade', '5th Grade', '6th Grade', '7th Grade', '8th Grade'],
    contactPerson: 'Mrs. Sunita Rao',
    establishedYear: 1995,
    isFirstLogin: false
  },
  {
    id: 'school-2',
    username: 'kv_indiranagar',
    schoolName: 'Kendriya Vidyalaya',
    schoolId: 'KV002',
    email: 'admin@kvindiranagar.com',
    phone: '+91-9876543215',
    password: 'school123',
    userType: 'school',
    createdAt: '2024-01-08T00:00:00Z',
    address: 'HAL Campus, Indiranagar, Bangalore - 560038',
    latitude: 12.9698,
    longitude: 77.6469,
    classes: ['1st Grade', '2nd Grade', '3rd Grade', '4th Grade', '5th Grade', '6th Grade', '7th Grade', '8th Grade', '9th Grade', '10th Grade'],
    contactPerson: 'Mr. Rakesh Gupta',
    establishedYear: 1985,
    isFirstLogin: false
  }
];

export const mockCaterers: Caterer[] = [
  {
    id: 'caterer-1',
    username: 'healthy_bites',
    email: 'contact@healthybites.com',
    phone: '+91-9876543216',
    password: 'caterer123',
    userType: 'caterer',
    createdAt: '2024-01-03T00:00:00Z',
    businessName: 'Healthy Bites Kitchen',
    address: '45, Food Street, Koramangala, Bangalore - 560095',
    contactPerson: 'Chef Priya Nair',
    latitude: 12.9351,
    longitude: 77.6253,
    rating: 4.7,
    isActive: true,
    menuItems: [],
    isFirstLogin: false
  },
  {
    id: 'caterer-2',
    username: 'moms_kitchen',
    email: 'info@momskitchen.com',
    phone: '+91-9876543217',
    password: 'caterer123',
    userType: 'caterer',
    createdAt: '2024-01-05T00:00:00Z',
    businessName: "Mom's Kitchen",
    address: '78, Culinary Lane, Indiranagar, Bangalore - 560038',
    contactPerson: 'Mrs. Lakshmi Devi',
    latitude: 12.9716,
    longitude: 77.6412,
    rating: 4.9,
    isActive: true,
    menuItems: [],
    isFirstLogin: false
  }
];

export const mockMenuItems: MenuItem[] = [
  {
    id: 'menu-1',
    catererId: 'caterer-1',
    name: 'Classic Vegetarian Thali',
    description: 'Traditional Indian vegetarian meal with rice, dal, vegetables, and roti',
    items: ['Basmati Rice', 'Dal Tadka', 'Mixed Vegetables', 'Roti (2 pcs)', 'Pickle', 'Curd'],
    nutritionalInfo: {
      calories: 450,
      protein: '15g',
      carbs: '65g',
      fat: '12g',
      fiber: '8g'
    },
    price: 120,
    category: 'lunchbox',
    isAvailable: true,
    allergens: ['gluten'],
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'
  },
  {
    id: 'menu-2',
    catererId: 'caterer-1',
    name: 'Protein Power Bowl',
    description: 'High-protein meal with chicken, quinoa, and fresh vegetables',
    items: ['Grilled Chicken', 'Quinoa', 'Broccoli', 'Sweet Potato', 'Avocado', 'Nuts'],
    nutritionalInfo: {
      calories: 520,
      protein: '35g',
      carbs: '45g',
      fat: '18g',
      fiber: '12g'
    },
    price: 180,
    category: 'lunchbox',
    isAvailable: true,
    allergens: ['nuts'],
    imageUrl: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg'
  },
  {
    id: 'menu-3',
    catererId: 'caterer-1',
    name: 'Fresh Fruit Bowl',
    description: 'Seasonal fresh fruits with honey and nuts',
    items: ['Apple', 'Banana', 'Orange', 'Grapes', 'Honey', 'Almonds'],
    nutritionalInfo: {
      calories: 180,
      protein: '4g',
      carbs: '35g',
      fat: '6g',
      fiber: '8g'
    },
    price: 80,
    category: 'fruit-bowl',
    isAvailable: true,
    allergens: ['nuts'],
    imageUrl: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'
  },
  {
    id: 'menu-4',
    catererId: 'caterer-2',
    name: 'South Indian Special',
    description: 'Authentic South Indian meal with sambar rice and accompaniments',
    items: ['Sambar Rice', 'Rasam', 'Poriyal', 'Papad', 'Pickle', 'Buttermilk'],
    nutritionalInfo: {
      calories: 420,
      protein: '12g',
      carbs: '70g',
      fat: '10g',
      fiber: '6g'
    },
    price: 110,
    category: 'lunchbox',
    isAvailable: true,
    allergens: [],
    imageUrl: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg'
  },
  {
    id: 'menu-5',
    catererId: 'caterer-2',
    name: 'Healthy Salad Bowl',
    description: 'Fresh mixed greens with protein and healthy dressing',
    items: ['Mixed Greens', 'Cherry Tomatoes', 'Cucumber', 'Paneer', 'Olive Oil Dressing'],
    nutritionalInfo: {
      calories: 280,
      protein: '18g',
      carbs: '15g',
      fat: '16g',
      fiber: '10g'
    },
    price: 140,
    category: 'lunchbox',
    isAvailable: true,
    allergens: ['dairy'],
    imageUrl: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg'
  },
  {
    id: 'menu-6',
    catererId: 'caterer-2',
    name: 'Tropical Fruit Mix',
    description: 'Exotic tropical fruits with coconut flakes',
    items: ['Mango', 'Pineapple', 'Papaya', 'Kiwi', 'Coconut Flakes', 'Mint'],
    nutritionalInfo: {
      calories: 160,
      protein: '2g',
      carbs: '38g',
      fat: '3g',
      fiber: '6g'
    },
    price: 90,
    category: 'fruit-bowl',
    isAvailable: true,
    allergens: [],
    imageUrl: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg'
  }
];

export const mockOrders: LunchboxOrder[] = [
  {
    id: 'order-1',
    parentId: 'parent-1',
    childId: 'child-1',
    childName: 'Aarav Sharma',
    schoolId: 'school-1',
    schoolName: 'Delhi Public School',
    pickupAddress: '123A, 5th Block, Koramangala, Bangalore - 560095',
    deliveryAddress: 'Plot No. 50, Koramangala, Bangalore - 560095',
    orderDate: '2024-02-01',
    deliveryTime: '12:30 PM',
    status: 'accepted',
    specialNotes: 'No nuts - child is allergic. Keep food warm.',
    isRecurring: true,
    recurringDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    deliveryStaffId: 'delivery-1',
    amount: 120,
    paymentStatus: 'paid',
    qrCode: 'LB001-AARAV-2024-02-01',
    estimatedTime: 25,
    orderType: 'caterer',
    items: [
      {
        menuItem: mockMenuItems[0],
        quantity: 1,
        specialInstructions: 'Extra rice please'
      }
    ],
    catererId: 'caterer-1',
    loyaltyPointsEarned: 12
  },
  {
    id: 'order-2',
    parentId: 'parent-2',
    childId: 'child-3',
    childName: 'Arjun Patel',
    schoolId: 'school-2',
    schoolName: 'Kendriya Vidyalaya',
    pickupAddress: '456B, 2nd Cross, Indiranagar, Bangalore - 560038',
    deliveryAddress: 'HAL Campus, Indiranagar, Bangalore - 560038',
    orderDate: '2024-02-01',
    deliveryTime: '01:00 PM',
    status: 'picked',
    specialNotes: 'Gluten-free meal required.',
    isRecurring: false,
    recurringDays: [],
    deliveryStaffId: 'delivery-2',
    amount: 200,
    paymentStatus: 'paid',
    qrCode: 'LB002-ARJUN-2024-02-01',
    estimatedTime: 20,
    orderType: 'caterer',
    items: [
      {
        menuItem: mockMenuItems[1],
        quantity: 1
      },
      {
        menuItem: mockMenuItems[2],
        quantity: 1
      }
    ],
    catererId: 'caterer-1',
    loyaltyPointsEarned: 20
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'parent-1',
    title: 'Order Accepted',
    message: 'Your lunchbox order for Aarav has been accepted by the delivery partner.',
    type: 'order-update',
    timestamp: '2024-02-01T08:30:00Z',
    isRead: false,
    orderId: 'order-1'
  },
  {
    id: 'notif-2',
    userId: 'parent-1',
    title: 'Pickup Completed',
    message: 'Lunchbox has been picked up from Healthy Bites Kitchen. Delivery in progress.',
    type: 'order-update',
    timestamp: '2024-02-01T10:15:00Z',
    isRead: false,
    orderId: 'order-1'
  },
  {
    id: 'notif-3',
    userId: 'delivery-1',
    title: 'New Order Available',
    message: 'A new delivery order is available in your area. Tap to accept.',
    type: 'info',
    timestamp: '2024-02-01T07:00:00Z',
    isRead: true,
    actionRequired: true
  },
  {
    id: 'notif-4',
    userId: 'parent-1',
    title: 'Loyalty Points Earned!',
    message: 'You earned 12 loyalty points from your recent order. Total: 150 points.',
    type: 'success',
    timestamp: '2024-02-01T12:45:00Z',
    isRead: false
  }
];

export const mockPayments: Payment[] = [
  {
    id: 'pay-1',
    orderId: 'order-1',
    amount: 120,
    method: 'upi',
    provider: 'PhonePe',
    status: 'success',
    transactionId: 'TXN001234567890',
    timestamp: '2024-02-01T08:25:00Z'
  },
  {
    id: 'pay-2',
    orderId: 'order-2',
    amount: 200,
    method: 'upi',
    provider: 'Google Pay',
    status: 'success',
    transactionId: 'TXN001234567891',
    timestamp: '2024-02-01T09:10:00Z'
  }
];

export const mockPolls: Poll[] = [
  {
    id: 'poll-1',
    title: 'What new cuisine would you like to see?',
    description: 'Help us decide what new type of meals to add to our menu',
    options: [
      { id: 'opt-1', text: 'Chinese', votes: 45, voters: ['parent-1', 'parent-2'] },
      { id: 'opt-2', text: 'Italian', votes: 32, voters: [] },
      { id: 'opt-3', text: 'Continental', votes: 28, voters: [] },
      { id: 'opt-4', text: 'Thai', votes: 15, voters: [] }
    ],
    createdBy: 'caterer-1',
    createdAt: '2024-01-25T00:00:00Z',
    endsAt: '2024-02-10T23:59:59Z',
    isActive: true
  }
];

export const mockFeedback: Feedback[] = [
  {
    id: 'feedback-1',
    userId: 'parent-1',
    orderId: 'order-1',
    catererId: 'caterer-1',
    rating: 5,
    comment: 'Excellent food quality and timely delivery. My child loved the meal!',
    timestamp: '2024-02-01T14:30:00Z',
    type: 'order'
  },
  {
    id: 'feedback-2',
    userId: 'parent-2',
    catererId: 'caterer-2',
    rating: 4,
    comment: 'Good variety of healthy options. Would like more gluten-free choices.',
    timestamp: '2024-01-30T16:20:00Z',
    type: 'caterer'
  }
];

// Helper functions for database operations
export const getAllUsers = () => [...mockUsers, ...mockParents, ...mockDeliveryStaff, ...mockSchools, ...mockCaterers];

export const getUserById = (id: string) => getAllUsers().find(user => user.id === id);

export const getUserByCredentials = (username: string, password: string) => 
  getAllUsers().find(user => user.username === username && user.password === password);

export const getChildrenByParentId = (parentId: string) => 
  mockChildren.filter(child => child.parentId === parentId);

export const getOrdersByParentId = (parentId: string) => 
  mockOrders.filter(order => order.parentId === parentId);

export const getOrdersByDeliveryStaffId = (staffId: string) => 
  mockOrders.filter(order => order.deliveryStaffId === staffId);

export const getOrdersBySchoolId = (schoolId: string) => 
  mockOrders.filter(order => order.schoolId === schoolId);

export const getOrdersByCatererId = (catererId: string) => 
  mockOrders.filter(order => order.catererId === catererId);

export const getNotificationsByUserId = (userId: string) => 
  mockNotifications.filter(notif => notif.userId === userId).sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

export const getMenuItemsByCatererId = (catererId: string) => 
  mockMenuItems.filter(item => item.catererId === catererId);

export const updateOrderStatus = (orderId: string, status: LunchboxOrder['status']) => {
  const orderIndex = mockOrders.findIndex(order => order.id === orderId);
  if (orderIndex !== -1) {
    mockOrders[orderIndex].status = status;
    if (status === 'delivered') {
      mockOrders[orderIndex].actualDeliveryTime = new Date().toLocaleTimeString();
    }
  }
};

export const addUser = (user: User) => {
  if (user.userType === 'parent') {
    mockParents.push(user as Parent);
  } else if (user.userType === 'delivery') {
    mockDeliveryStaff.push(user as DeliveryStaff);
  } else if (user.userType === 'school') {
    mockSchools.push(user as School);
  } else if (user.userType === 'caterer') {
    mockCaterers.push(user as Caterer);
  } else {
    mockUsers.push(user);
  }
};

export const addChild = (child: Child) => {
  mockChildren.push(child);
  const parent = mockParents.find(p => p.id === child.parentId);
  if (parent) {
    parent.children.push(child);
    parent.noOfChildren = parent.children.length;
  }
};

export const addOrder = (order: LunchboxOrder) => {
  mockOrders.push(order);
};

export const addNotification = (notification: Notification) => {
  mockNotifications.push(notification);
};

export const markNotificationAsRead = (notificationId: string) => {
  const notification = mockNotifications.find(n => n.id === notificationId);
  if (notification) {
    notification.isRead = true;
  }
};

export const updateUserLoyaltyPoints = (userId: string, points: number) => {
  const parent = mockParents.find(p => p.id === userId);
  if (parent) {
    parent.loyaltyPoints = (parent.loyaltyPoints || 0) + points;
  }
};

export const addMenuItem = (menuItem: MenuItem) => {
  mockMenuItems.push(menuItem);
  const caterer = mockCaterers.find(c => c.id === menuItem.catererId);
  if (caterer) {
    caterer.menuItems.push(menuItem);
  }
};

export const updateMenuItem = (menuItemId: string, updates: Partial<MenuItem>) => {
  const itemIndex = mockMenuItems.findIndex(item => item.id === menuItemId);
  if (itemIndex !== -1) {
    mockMenuItems[itemIndex] = { ...mockMenuItems[itemIndex], ...updates };
  }
};

// Update children data to link with parents
mockParents[0].children = [mockChildren[0], mockChildren[1]];
mockParents[1].children = [mockChildren[2]];

// Update caterers with menu items
mockCaterers[0].menuItems = mockMenuItems.filter(item => item.catererId === 'caterer-1');
mockCaterers[1].menuItems = mockMenuItems.filter(item => item.catererId === 'caterer-2');