import mongoose from 'mongoose';
import dotenv from 'dotenv'
import Member from '../models/Member.js';
import Horse from '../models/Horse.js';
import Booking from '../models/Booking.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedMembers = [
  {
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '(555) 123-4567',
    membershipType: 'Premium',
    status: 'Active',
    experienceLevel: 'Intermediate',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'Mike Davis',
    email: 'mike.davis@email.com',
    phone: '(555) 987-6543',
    membershipType: 'Standard',
    status: 'Active',
    experienceLevel: 'Beginner',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'Emma Wilson',
    email: 'emma.w@email.com',
    phone: '(555) 456-7890',
    membershipType: 'Premium',
    status: 'Active',
    experienceLevel: 'Advanced',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  },
  {
    name: 'James Brown',
    email: 'james.brown@email.com',
    phone: '(555) 321-0987',
    membershipType: 'Basic',
    status: 'Inactive',
    experienceLevel: 'Beginner',
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  }
];

const seedHorses = [
  {
    name: 'Thunder',
    breed: 'Arabian',
    age: 8,
    gender: 'Stallion',
    color: 'Bay',
    status: 'Available',
    experienceLevel: 'Intermediate',
    lastVetCheck: new Date('2024-01-05'),
    nextVetCheck: new Date('2024-04-05'),
    image: 'https://images.pexels.com/photos/635499/pexels-photo-635499.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  },
  {
    name: 'Storm',
    breed: 'Quarter Horse',
    age: 12,
    gender: 'Mare',
    color: 'Chestnut',
    status: 'Available',
    experienceLevel: 'Beginner',
    lastVetCheck: new Date('2024-01-02'),
    nextVetCheck: new Date('2024-04-02'),
    image: 'https://images.pexels.com/photos/1996338/pexels-photo-1996338.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  },
  {
    name: 'Midnight',
    breed: 'Friesian',
    age: 6,
    gender: 'Stallion',
    color: 'Black',
    status: 'Available',
    experienceLevel: 'Advanced',
    lastVetCheck: new Date('2023-12-28'),
    nextVetCheck: new Date('2024-03-28'),
    image: 'https://images.pexels.com/photos/139399/pexels-photo-139399.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  },
  {
    name: 'Blaze',
    breed: 'Paint Horse',
    age: 9,
    gender: 'Gelding',
    color: 'Pinto',
    status: 'Maintenance',
    experienceLevel: 'Intermediate',
    lastVetCheck: new Date('2024-01-08'),
    nextVetCheck: new Date('2024-04-08'),
    image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  },
  {
    name: 'Spirit',
    breed: 'Mustang',
    age: 7,
    gender: 'Mare',
    color: 'Palomino',
    status: 'Available',
    experienceLevel: 'Beginner',
    lastVetCheck: new Date('2024-01-03'),
    nextVetCheck: new Date('2024-04-03'),
    image: 'https://images.pexels.com/photos/1996339/pexels-photo-1996339.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  },
  {
    name: 'Phoenix',
    breed: 'Thoroughbred',
    age: 10,
    gender: 'Stallion',
    color: 'Brown',
    status: 'Available',
    experienceLevel: 'Advanced',
    lastVetCheck: new Date('2024-01-01'),
    nextVetCheck: new Date('2024-04-01'),
    image: 'https://images.pexels.com/photos/52500/horse-herd-fog-nature-52500.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Member.deleteMany({});
    await Horse.deleteMany({});
    await Booking.deleteMany({});

    console.log('Cleared existing data');

    // Insert seed data
    const members = await Member.insertMany(seedMembers);
    const horses = await Horse.insertMany(seedHorses);

    console.log('Inserted members and horses');

    // Create some sample bookings
    const sampleBookings = [
      {
        member: members[0]._id,
        horse: horses[0]._id,
        type: 'Lesson',
        date: new Date('2024-01-12'),
        time: '14:00',
        duration: 60,
        instructor: 'Emily Rodriguez',
        status: 'Confirmed',
        price: 75,
        paymentStatus: 'Paid'
      },
      {
        member: members[1]._id,
        horse: horses[1]._id,
        type: 'Trail Ride',
        date: new Date('2024-01-12'),
        time: '16:00',
        duration: 90,
        instructor: 'John Smith',
        status: 'Confirmed',
        price: 120,
        paymentStatus: 'Paid'
      },
      {
        member: members[2]._id,
        horse: horses[3]._id,
        type: 'Lesson',
        date: new Date('2024-01-13'),
        time: '10:00',
        duration: 60,
        instructor: 'Emily Rodriguez',
        status: 'Pending',
        price: 75,
        paymentStatus: 'Pending'
      }
    ];

    await Booking.insertMany(sampleBookings);

    console.log('Database seeded successfully!');
    console.log(`Created ${members.length} members`);
    console.log(`Created ${horses.length} horses`);
    console.log(`Created ${sampleBookings.length} bookings`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();