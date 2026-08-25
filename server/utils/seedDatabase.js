import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, ROLES } from '../models/User.js';
import { Hotel } from '../models/Hotel.js';
import { Room } from '../models/Room.js';
import { Booking } from '../models/Booking.js';
import { Customer } from '../models/Customer.js';
import { Employee } from '../models/Employee.js';
import { InventoryItem } from '../models/InventoryItem.js';

dotenv.config();

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/imperialstay_db';
    await mongoose.connect(mongoUri);
    console.log(`[Seed Script] Connected to MongoDB: ${mongoUri}`);

    // 1. Seed or Update Hotel Metadata
    let hotel = await Hotel.findOne();
    if (!hotel) {
      hotel = await Hotel.create({
        name: 'ImperialStay Luxury Resort & Spa',
        brand: 'ImperialStay Hotels Group',
        starRating: '5-Star Luxury Heritage',
        gstNumber: '22AAAAA0000A1Z5',
        regNumber: 'REG-LUX-2026-9900',
        email: 'concierge@imperialstay.com',
        isConfigured: true,
      });
      console.log('[Seed Script] Created Hotel Metadata.');
    } else {
      hotel.name = 'ImperialStay Luxury Resort & Spa';
      hotel.isConfigured = true;
      await hotel.save();
      console.log('[Seed Script] Updated Hotel Metadata.');
    }

    // 2. Idempotent Seed for Users across all 13 Roles
    const rolesList = Object.values(ROLES);
    let seededCount = 0;

    for (const role of rolesList) {
      const roleSlug = role.toLowerCase().replace(/\s+/g, '');
      const email = `${roleSlug}@imperialstay.com`.toLowerCase().trim();
      const existingUser = await User.findOne({ email });

      if (existingUser) {
        existingUser.name = `${role} Account`;
        existingUser.password = 'password123'; // Will trigger pre-save bcrypt re-hash
        existingUser.role = role;
        existingUser.department = role.includes('Manager') || role.includes('Admin') || role === 'Owner' ? 'Executive Board' : 'Operations';
        existingUser.phone = '+1 (800) 555-ROYAL';
        existingUser.isVerified = true;
        await existingUser.save();
      } else {
        await User.create({
          name: `${role} Account`,
          email,
          password: 'password123',
          role,
          department: role.includes('Manager') || role.includes('Admin') || role === 'Owner' ? 'Executive Board' : 'Operations',
          phone: '+1 (800) 555-ROYAL',
          isVerified: true,
        });
      }
      seededCount++;
    }
    console.log(`[Seed Script] Successfully verified/seeded ${seededCount} User Accounts across all 13 Roles.`);

    // 3. Seed Rooms if empty
    const roomCount = await Room.countDocuments();
    if (roomCount === 0) {
      const rooms = [
        { number: '101', floor: '1st Floor', category: 'Deluxe Suite', price: 350, status: 'Available', cleaningStatus: 'Clean' },
        { number: '202', floor: '2nd Floor', category: 'Executive Ocean Suite', price: 650, status: 'Occupied', cleaningStatus: 'Inspected' },
        { number: '501', floor: '5th Floor', category: 'Royal Presidential Suite', price: 1850, status: 'Occupied', cleaningStatus: 'Clean' },
        { number: '304', floor: '3rd Floor', category: 'Garden Villa', price: 900, status: 'Cleaning', cleaningStatus: 'In Progress' },
        { number: '405', floor: '4th Floor', category: 'Penthouse Panorama', price: 2500, status: 'Maintenance', cleaningStatus: 'Dirty' },
      ];
      await Room.insertMany(rooms);
      console.log('[Seed Script] Demo Luxury Rooms Seeded.');
    }

    // 4. Seed Inventory Items if empty
    const inventoryCount = await InventoryItem.countDocuments();
    if (inventoryCount === 0) {
      const inventory = [
        { name: 'Egyptian Cotton Bedsheets', category: 'Linens', quantity: 250, unitPrice: 85, minReorderLevel: 50 },
        { name: 'Moët & Chandon Champagne', category: 'Food & Beverage', quantity: 60, unitPrice: 140, minReorderLevel: 20 },
        { name: 'Organic Herbal Shampoo Bottling', category: 'Amenities', quantity: 500, unitPrice: 6, minReorderLevel: 100 },
        { name: 'Air Filter Replacements H13', category: 'Maintenance Parts', quantity: 15, unitPrice: 45, minReorderLevel: 10, status: 'Low Stock' },
      ];
      await InventoryItem.insertMany(inventory);
      console.log('[Seed Script] Inventory items seeded.');
    }

    console.log('\n==================================================');
    console.log(' ImperialStay Database Seeding Completed!');
    console.log(' Log in with email: owner@imperialstay.com');
    console.log(' Password: password123');
    console.log('==================================================\n');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Script Error]:', error);
    process.exit(1);
  }
};

seedData();
