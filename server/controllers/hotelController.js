import { Hotel } from '../models/Hotel.js';
import { Room } from '../models/Room.js';
import { RoomCategory } from '../models/RoomCategory.js';

// Get Hotel Configuration
export const getHotel = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne().populate('roomCategories');
    if (!hotel) {
      hotel = await Hotel.create({});
    }
    res.status(200).json({
      success: true,
      message: 'Hotel configuration retrieved successfully',
      data: hotel,
    });
  } catch (error) {
    next(error);
  }
};

// Owner First-Time Setup Wizard Controller
export const setupHotel = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) {
      hotel = new Hotel(req.body);
    } else {
      Object.assign(hotel, req.body);
    }
    hotel.isSetupCompleted = true;
    if (req.user) hotel.updatedBy = req.user._id;

    await hotel.save();

    // Auto-generate rooms if generator settings present
    if (req.body.roomGeneratorSettings || req.body.generateRooms) {
      await autoGenerateRoomsHelper(hotel, req.body.roomGeneratorSettings || {});
    }

    // Broadcast WebSockets event
    const io = req.app.get('socketio');
    if (io) {
      io.emit('hotel:updated', { event: 'setup_completed', hotel });
    }

    res.status(200).json({
      success: true,
      message: 'ImperialStay Hotel Setup Completed Successfully',
      data: hotel,
    });
  } catch (error) {
    next(error);
  }
};

// Update Hotel Settings
export const updateHotel = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) {
      hotel = await Hotel.create(req.body);
    } else {
      hotel = await Hotel.findByIdAndUpdate(hotel._id, req.body, { new: true, runValidators: true });
    }

    const io = req.app.get('socketio');
    if (io) io.emit('settings:changed', { section: 'general', hotel });

    res.status(200).json({
      success: true,
      message: 'Hotel settings updated',
      data: hotel,
    });
  } catch (error) {
    next(error);
  }
};

// Upload Logo
export const uploadLogo = async (req, res, next) => {
  try {
    const { logoUrl } = req.body;
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});
    hotel.logo = logoUrl || req.file?.path || hotel.logo;
    await hotel.save();

    res.status(200).json({ success: true, message: 'Hotel logo updated', data: { logo: hotel.logo } });
  } catch (error) {
    next(error);
  }
};

// Upload Gallery
export const uploadGallery = async (req, res, next) => {
  try {
    const { images } = req.body;
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});
    hotel.gallery = Array.from(new Set([...hotel.gallery, ...images]));
    await hotel.save();

    res.status(200).json({ success: true, message: 'Gallery images updated', data: { gallery: hotel.gallery } });
  } catch (error) {
    next(error);
  }
};

// Update Policies
export const updatePolicies = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});
    hotel.policies = { ...hotel.policies, ...req.body };
    await hotel.save();

    res.status(200).json({ success: true, message: 'Hotel policies updated', data: hotel.policies });
  } catch (error) {
    next(error);
  }
};

// Update Taxes
export const updateTaxes = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});
    hotel.taxes = { ...hotel.taxes, ...req.body };
    await hotel.save();

    res.status(200).json({ success: true, message: 'Tax rates updated', data: hotel.taxes });
  } catch (error) {
    next(error);
  }
};

// Update Payment Settings
export const updatePaymentSettings = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});
    hotel.paymentMethods = { ...hotel.paymentMethods, ...req.body };
    await hotel.save();

    res.status(200).json({ success: true, message: 'Payment gateway settings updated', data: hotel.paymentMethods });
  } catch (error) {
    next(error);
  }
};

// Update SMTP
export const updateSMTP = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});
    hotel.smtpSettings = { ...hotel.smtpSettings, ...req.body };
    await hotel.save();

    res.status(200).json({ success: true, message: 'SMTP settings updated', data: hotel.smtpSettings });
  } catch (error) {
    next(error);
  }
};

// Update Cloudinary Settings
export const updateCloudinary = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});
    hotel.cloudinarySettings = { ...hotel.cloudinarySettings, ...req.body };
    await hotel.save();

    res.status(200).json({ success: true, message: 'Cloudinary settings updated', data: hotel.cloudinarySettings });
  } catch (error) {
    next(error);
  }
};

// Automated Room Generator (Part 3)
export const generateRoomsAutomatically = async (req, res, next) => {
  try {
    let hotel = await Hotel.findOne();
    if (!hotel) hotel = await Hotel.create({});

    const { totalFloors = 6, roomsPerFloor = 20, prefix = '' } = req.body;
    hotel.roomGeneratorSettings = { totalFloors, roomsPerFloor, prefix };
    await hotel.save();

    const createdRooms = await autoGenerateRoomsHelper(hotel, { totalFloors, roomsPerFloor, prefix });

    const io = req.app.get('socketio');
    if (io) io.emit('room:generated', { count: createdRooms.length });

    res.status(200).json({
      success: true,
      message: `Successfully provisioned ${createdRooms.length} rooms across ${totalFloors} floors in MongoDB`,
      data: { totalGenerated: createdRooms.length, floors: totalFloors },
    });
  } catch (error) {
    next(error);
  }
};

// Helper for automated room generation
const autoGenerateRoomsHelper = async (hotel, settings) => {
  const totalFloors = settings.totalFloors || 6;
  const roomsPerFloor = settings.roomsPerFloor || 20;
  const categories = ['Deluxe Suite', 'Executive Ocean Suite', 'Royal Presidential Suite', 'Garden Villa', 'Penthouse Panorama'];

  const newRooms = [];
  for (let floor = 1; floor <= totalFloors; floor++) {
    for (let r = 1; r <= roomsPerFloor; r++) {
      const roomNum = `${settings.prefix || ''}${floor}${r < 10 ? '0' : ''}${r}`;
      const cat = categories[(r + floor) % categories.length];
      const price = cat.includes('Presidential') ? 1850 : cat.includes('Executive') ? 650 : cat.includes('Penthouse') ? 2500 : 350;

      // Upsert room by number
      const existing = await Room.findOne({ number: roomNum });
      if (!existing) {
        newRooms.push({
          number: roomNum,
          floor: `${floor}${floor === 1 ? 'st' : floor === 2 ? 'nd' : floor === 3 ? 'rd' : 'th'} Floor`,
          category: cat,
          price,
          status: 'Available',
          cleaningStatus: 'Clean',
          maintenanceStatus: 'Operational',
          qrCode: `QR-RM-${roomNum}-ROYAL`,
          amenities: ['King Bed', 'Ocean View', 'Smart TV', 'Jacuzzi'],
          images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600'],
        });
      }
    }
  }

  if (newRooms.length > 0) {
    return await Room.insertMany(newRooms);
  }
  return [];
};

// Room Category CRUD (Part 4)
export const getRoomCategories = async (req, res, next) => {
  try {
    const categories = await RoomCategory.find().sort({ price: 1 });
    res.status(200).json({ success: true, message: 'Room categories fetched', data: categories });
  } catch (error) {
    next(error);
  }
};

export const createRoomCategory = async (req, res, next) => {
  try {
    const category = await RoomCategory.create(req.body);
    res.status(201).json({ success: true, message: 'Room category created', data: category });
  } catch (error) {
    next(error);
  }
};

export const updateRoomCategory = async (req, res, next) => {
  try {
    const category = await RoomCategory.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, message: 'Room category updated', data: category });
  } catch (error) {
    next(error);
  }
};

export const deleteRoomCategory = async (req, res, next) => {
  try {
    await RoomCategory.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Room category deleted', data: { id: req.params.id } });
  } catch (error) {
    next(error);
  }
};
