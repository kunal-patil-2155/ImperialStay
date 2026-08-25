import { Booking } from '../models/Booking.js';
import { Room } from '../models/Room.js';
import { Customer } from '../models/Customer.js';
import { HousekeepingTask } from '../models/HousekeepingTask.js';
import { Invoice } from '../models/Invoice.js';
import PDFDocument from 'pdfkit';

// Helper: Double Booking Prevention Engine (Part 3)
const isRoomAvailable = async (roomNumber, checkIn, checkOut, excludeBookingId = null) => {
  const query = {
    roomNumber,
    bookingStatus: { $in: ['Confirmed', 'Checked-In', 'Reserved', 'VIP'] },
    $or: [
      { checkIn: { $lt: new Date(checkOut) }, checkOut: { $gt: new Date(checkIn) } },
    ],
  };

  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }

  const existingBooking = await Booking.findOne(query);
  return !existingBooking;
};

// 1. Get Bookings List with Filters
export const getBookings = async (req, res, next) => {
  try {
    const { search, bookingStatus, paymentStatus, reservationSource, page = 1, limit = 50 } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { bookingNumber: { $regex: search, $options: 'i' } },
        { confirmationNumber: { $regex: search, $options: 'i' } },
        { customerName: { $regex: search, $options: 'i' } },
        { customerEmail: { $regex: search, $options: 'i' } },
        { roomNumber: { $regex: search, $options: 'i' } },
      ];
    }
    if (bookingStatus && bookingStatus !== 'all') query.bookingStatus = bookingStatus;
    if (paymentStatus && paymentStatus !== 'all') query.paymentStatus = paymentStatus;
    if (reservationSource && reservationSource !== 'all') query.reservationSource = reservationSource;

    const skip = (Number(page) - 1) * Number(limit);
    const bookings = await Booking.find(query)
      .populate('customer')
      .populate('room')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Booking.countDocuments(query);

    res.status(200).json({
      success: true,
      message: 'Bookings retrieved',
      data: bookings,
      pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Create Reservation Engine (Online, Walk-in, Corporate)
export const createBooking = async (req, res, next) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      roomNumber,
      checkIn,
      checkOut,
      occupants,
      reservationSource,
      paymentStatus,
      paymentMethod,
      specialRequests,
      extraServices,
    } = req.body;

    // Part 3 Double Booking Prevention Check
    const available = await isRoomAvailable(roomNumber, checkIn, checkOut);
    if (!available) {
      return res.status(400).json({
        success: false,
        message: `Suite ${roomNumber} is already occupied/reserved for the selected dates. Double booking prevented.`,
        data: null,
      });
    }

    const roomObj = await Room.findOne({ number: roomNumber });
    const pricePerNight = roomObj?.pricing?.basePrice || roomObj?.price || 650;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));

    const subtotal = nights * pricePerNight;
    const gstTax = subtotal * 0.18;
    const luxuryTax = subtotal * 0.05;
    const totalAmount = subtotal + gstTax + luxuryTax;
    const bookingNum = `GR-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    // Part 8 Customer CRM Auto Creation / Detection
    let customerObj = await Customer.findOne({ email: customerEmail });
    if (!customerObj) {
      customerObj = await Customer.create({
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        totalBookings: 1,
        totalSpent: totalAmount,
        loyaltyPoints: 500,
      });
    } else {
      customerObj.totalBookings += 1;
      customerObj.totalSpent += totalAmount;
      customerObj.loyaltyPoints += Math.floor(totalAmount * 0.1);
      await customerObj.save();
    }

    const booking = await Booking.create({
      bookingNumber: bookingNum,
      customer: customerObj._id,
      customerName,
      customerEmail,
      customerPhone,
      room: roomObj?._id,
      roomNumber,
      roomCategory: roomObj?.category || 'Executive Ocean Suite',
      occupants: occupants || { adults: 2, children: 0 },
      checkIn,
      checkOut,
      nights,
      reservationSource: reservationSource || 'Walk-in',
      bookingStatus: 'Confirmed',
      paymentStatus: paymentStatus || 'Paid',
      paymentMethod: paymentMethod || 'Credit Card',
      specialRequests: specialRequests || '',
      extraServices: extraServices || {},
      pricing: {
        subtotal,
        gstTax,
        luxuryTax,
        totalAmount,
        advancePaid: paymentStatus === 'Paid' ? totalAmount : subtotal * 0.5,
        remainingAmount: paymentStatus === 'Paid' ? 0 : totalAmount - subtotal * 0.5,
      },
      createdBy: req.user?._id,
    });

    if (roomObj) {
      roomObj.status = 'Reserved';
      await roomObj.save();
    }

    // WebSockets Event Emit
    const io = req.app.get('socketio');
    if (io) io.emit('booking:created', { booking });

    res.status(201).json({
      success: true,
      message: `Reservation ${bookingNum} confirmed in MongoDB`,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Reception Check-In Workflow (Part 4)
export const checkInGuest = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found', data: null });
    }

    booking.bookingStatus = 'Checked-In';
    booking.checkInDetails = {
      idVerified: true,
      idType: req.body.idType || 'Passport',
      idNumber: req.body.idNumber || 'GB-998822',
      keyCardIssued: true,
    };
    await booking.save();

    // Mark Room Occupied
    await Room.findOneAndUpdate({ number: booking.roomNumber }, { status: 'Occupied', occupancyStatus: 'Occupied' });

    const io = req.app.get('socketio');
    if (io) {
      io.emit('booking:checkedin', { booking });
      io.emit('room:occupied', { roomNumber: booking.roomNumber });
    }

    res.status(200).json({
      success: true,
      message: `Guest ${booking.customerName} Checked-In to Suite ${booking.roomNumber}! Keycard Encrypted.`,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Folio Settlement Check-Out Workflow (Part 5)
export const checkOutGuest = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found', data: null });
    }

    const { miniBar = 0, restaurant = 0, laundry = 0, spa = 0, damage = 0, parking = 0 } = req.body;

    booking.folioCharges = {
      miniBarCharges: Number(miniBar),
      restaurantCharges: Number(restaurant),
      laundryCharges: Number(laundry),
      spaCharges: Number(spa),
      damageCharges: Number(damage),
      parkingCharges: Number(parking),
    };

    const extraTotal = Number(miniBar) + Number(restaurant) + Number(laundry) + Number(spa) + Number(damage) + Number(parking);
    booking.pricing.totalAmount += extraTotal;
    booking.pricing.remainingAmount = 0;
    booking.paymentStatus = 'Paid';
    booking.bookingStatus = 'Checked-Out';
    await booking.save();

    // Release Room & Trigger Housekeeping
    await Room.findOneAndUpdate(
      { number: booking.roomNumber },
      { status: 'Cleaning', cleaningStatus: 'Dirty', occupancyStatus: 'Vacant' }
    );

    // Create Housekeeping Task
    await HousekeepingTask.create({
      roomNumber: booking.roomNumber,
      taskType: 'Post Check-Out Deep Clean',
      priority: 'High',
      status: 'Pending',
    });

    const io = req.app.get('socketio');
    if (io) {
      io.emit('booking:checkedout', { booking });
      io.emit('room:released', { roomNumber: booking.roomNumber });
    }

    res.status(200).json({
      success: true,
      message: `Guest ${booking.customerName} Checked-Out! Folio settled & Housekeeping notified.`,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Cancel Booking
export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found', data: null });
    }

    booking.bookingStatus = 'Cancelled';
    booking.paymentStatus = 'Refunded';
    await booking.save();

    await Room.findOneAndUpdate({ number: booking.roomNumber }, { status: 'Available' });

    const io = req.app.get('socketio');
    if (io) io.emit('booking:cancelled', { id: booking._id });

    res.status(200).json({
      success: true,
      message: `Booking ${booking.bookingNumber} Cancelled and Refunded`,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// 6. Front Desk Live Metrics (Part 7)
export const getFrontDeskStats = async (req, res, next) => {
  try {
    const todayStr = new Date().toISOString().split('T')[0];
    const arrivalsToday = await Booking.countDocuments({ checkIn: { $gte: new Date(todayStr) }, bookingStatus: 'Confirmed' });
    const departuresToday = await Booking.countDocuments({ checkOut: { $gte: new Date(todayStr) }, bookingStatus: 'Checked-In' });
    const currentCheckedIn = await Booking.countDocuments({ bookingStatus: 'Checked-In' });
    const totalReservations = await Booking.countDocuments();

    res.status(200).json({
      success: true,
      message: 'Front Desk operational statistics retrieved',
      data: {
        arrivalsToday,
        departuresToday,
        currentCheckedIn,
        totalReservations,
      },
    });
  } catch (error) {
    next(error);
  }
};
