import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Property from '../models/Property.js';
import Review from '../models/Review.js';
import connectDB from '../config/db.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Property.deleteMany({});
    await Review.deleteMany({});

    console.log('Data cleared...');

    // Create users
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@nestfinder.com',
      password: 'admin123',
      role: 'admin',
      phone: '9876543210',
    });

    const owner1 = await User.create({
      name: 'Rajesh Kumar',
      email: 'owner1@nestfinder.com',
      password: 'owner123',
      role: 'owner',
      phone: '9876543211',
    });

    const owner2 = await User.create({
      name: 'Priya Sharma',
      email: 'owner2@nestfinder.com',
      password: 'owner123',
      role: 'owner',
      phone: '9876543212',
    });

    const buyer = await User.create({
      name: 'Amit Patel',
      email: 'buyer@nestfinder.com',
      password: 'buyer123',
      role: 'buyer',
      phone: '9876543213',
      preferences: {
        budget: 25000,
        preferredCity: 'Mumbai',
        listingType: 'rent',
        amenities: ['Parking', 'Gym', 'WiFi'],
        lifestyle: 'urban',
        bhk: 2,
      },
    });

    console.log('Users created...');

    const properties = [
      {
        title: 'Spacious 2BHK in Bandra West',
        description: 'Beautiful 2BHK flat with sea view, fully furnished with modern amenities. Close to Bandra station and shopping areas.',
        type: 'rent',
        category: 'flat',
        city: 'Mumbai',
        locality: 'Bandra',
        coordinates: { lat: 19.0596, lng: 72.8295 },
        price: 45000,
        bhk: 2,
        furnishing: 'fully-furnished',
        amenities: ['Parking', 'Gym', 'WiFi', 'Power Backup', 'Lift'],
        images: ['https://picsum.photos/seed/bandra1/800/600', 'https://picsum.photos/seed/bandra2/800/600'],
        ownerId: owner1._id,
        verified: true,
      },
      {
        title: 'Modern 1BHK near Andheri Metro',
        description: 'Compact and cozy 1BHK apartment, perfect for working professionals. Walking distance to metro station.',
        type: 'rent',
        category: 'flat',
        city: 'Mumbai',
        locality: 'Andheri',
        coordinates: { lat: 19.1136, lng: 72.8697 },
        price: 22000,
        bhk: 1,
        furnishing: 'semi-furnished',
        amenities: ['Parking', 'WiFi', 'Lift', 'Security'],
        images: ['https://picsum.photos/seed/andheri1/800/600'],
        ownerId: owner1._id,
        verified: true,
      },
      {
        title: 'Luxury 3BHK in Powai',
        description: 'Premium 3BHK with lake view in Hiranandani Gardens. Includes clubhouse access and swimming pool.',
        type: 'rent',
        category: 'flat',
        city: 'Mumbai',
        locality: 'Powai',
        coordinates: { lat: 19.1176, lng: 72.9060 },
        price: 75000,
        bhk: 3,
        furnishing: 'fully-furnished',
        amenities: ['Parking', 'Gym', 'Swimming Pool', 'WiFi', 'Power Backup', 'Lift', 'Clubhouse'],
        images: ['https://picsum.photos/seed/powai1/800/600'],
        ownerId: owner2._id,
        verified: true,
      },
      {
        title: 'Affordable PG for Students',
        description: 'Clean and safe PG accommodation with meals included. Near colleges and public transport.',
        type: 'rent',
        category: 'PG',
        city: 'Bangalore',
        locality: 'Koramangala',
        coordinates: { lat: 12.9352, lng: 77.6245 },
        price: 12000,
        bhk: 1,
        furnishing: 'fully-furnished',
        amenities: ['WiFi', 'Meals', 'Laundry', 'Security'],
        images: ['https://picsum.photos/seed/pg1/800/600'],
        ownerId: owner2._id,
        verified: false,
      },
      {
        title: '2BHK Flat in Koramangala',
        description: 'Well-maintained 2BHK in prime Koramangala location. Near tech parks and restaurants.',
        type: 'rent',
        category: 'flat',
        city: 'Bangalore',
        locality: 'Koramangala',
        coordinates: { lat: 12.9279, lng: 77.6271 },
        price: 28000,
        bhk: 2,
        furnishing: 'semi-furnished',
        amenities: ['Parking', 'WiFi', 'Lift', 'Power Backup'],
        images: ['https://picsum.photos/seed/koramangala1/800/600'],
        ownerId: owner1._id,
        verified: true,
      },
      {
        title: 'Independent House in South Delhi',
        description: 'Beautiful 4BHK independent house with garden. Ideal for families. Near top schools.',
        type: 'buy',
        category: 'house',
        city: 'Delhi',
        locality: 'South Delhi',
        coordinates: { lat: 28.5244, lng: 77.2066 },
        price: 25000000,
        bhk: 4,
        furnishing: 'semi-furnished',
        amenities: ['Parking', 'Garden', 'Power Backup', 'Security'],
        images: ['https://picsum.photos/seed/delhi1/800/600'],
        ownerId: owner2._id,
        verified: true,
      },
      {
        title: 'Commercial Office Space - Hinjewadi',
        description: 'Ready-to-move office space in IT hub. 2000 sq ft with conference room and pantry.',
        type: 'rent',
        category: 'commercial',
        city: 'Pune',
        locality: 'Hinjewadi',
        coordinates: { lat: 18.5912, lng: 73.7389 },
        price: 85000,
        bhk: 0,
        furnishing: 'fully-furnished',
        amenities: ['Parking', 'WiFi', 'Power Backup', 'Lift', 'Conference Room'],
        images: ['https://picsum.photos/seed/hinjewadi1/800/600'],
        ownerId: owner1._id,
        verified: false,
      },
      {
        title: 'Cozy Studio in Indiranagar',
        description: 'Compact studio apartment perfect for singles. Fully furnished with all utilities.',
        type: 'rent',
        category: 'flat',
        city: 'Bangalore',
        locality: 'Indiranagar',
        coordinates: { lat: 12.9784, lng: 77.6408 },
        price: 18000,
        bhk: 1,
        furnishing: 'fully-furnished',
        amenities: ['WiFi', 'Lift', 'Security'],
        images: ['https://picsum.photos/seed/indiranagar1/800/600'],
        ownerId: owner2._id,
        verified: true,
      },
      {
        title: 'Student Hostel near IIT Powai',
        description: 'Affordable hostel with study rooms, cafeteria, and 24/7 security. Ideal for students.',
        type: 'rent',
        category: 'hostel',
        city: 'Mumbai',
        locality: 'Powai',
        coordinates: { lat: 19.1334, lng: 72.9133 },
        price: 8000,
        bhk: 1,
        furnishing: 'fully-furnished',
        amenities: ['WiFi', 'Meals', 'Laundry', 'Security', 'Study Room'],
        images: ['https://picsum.photos/seed/hostel1/800/600'],
        ownerId: owner1._id,
        verified: true,
      },
      {
        title: '3BHK Premium Flat - Bandra',
        description: 'Luxury 3BHK with modular kitchen, Italian marble flooring, and smart home features.',
        type: 'buy',
        category: 'flat',
        city: 'Mumbai',
        locality: 'Bandra',
        coordinates: { lat: 19.0544, lng: 72.8260 },
        price: 35000000,
        bhk: 3,
        furnishing: 'fully-furnished',
        amenities: ['Parking', 'Gym', 'Swimming Pool', 'WiFi', 'Power Backup', 'Lift'],
        images: ['https://picsum.photos/seed/bandra3bhk/800/600'],
        ownerId: owner2._id,
        verified: true,
      },
    ];

    const createdProperties = await Property.insertMany(properties);
    console.log(`${createdProperties.length} properties created...`);

    // Create sample reviews
    await Review.insertMany([
      {
        ownerId: owner1._id,
        userId: buyer._id,
        propertyId: createdProperties[0]._id,
        rating: 5,
        comment: 'Excellent property! Rajesh was very helpful throughout the process.',
      },
      {
        ownerId: owner1._id,
        userId: buyer._id,
        propertyId: createdProperties[1]._id,
        rating: 4,
        comment: 'Good location and well-maintained flat. Minor plumbing issue but owner fixed it quickly.',
      },
    ]);

    console.log('Reviews created...');
    console.log('\n--- Seed Data Complete ---');
    console.log('Admin: admin@nestfinder.com / admin123');
    console.log('Owner: owner1@nestfinder.com / owner123');
    console.log('Buyer: buyer@nestfinder.com / buyer123');
    console.log('---------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
