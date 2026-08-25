import { Customer } from '../models/Customer.js';
import { Booking } from '../models/Booking.js';
import { Invoice } from '../models/Invoice.js';
import { Complaint } from '../models/Complaint.js';
import { Review } from '../models/Review.js';

// 1. Get Customers List with CRM Filters
export const getCustomers = async (req, res, next) => {
  try {
    const { search, tier, isVIP, isBlacklisted, page = 1, limit = 50 } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { guestId: { $regex: search, $options: 'i' } },
        { membershipNumber: { $regex: search, $options: 'i' } },
      ];
    }
    if (tier && tier !== 'all') query.membershipTier = tier;
    if (isVIP === 'true') query['flags.isVIP'] = true;
    if (isBlacklisted === 'true') query['flags.isBlacklisted'] = true;

    const skip = (Number(page) - 1) * Number(limit);
    const customers = await Customer.find(query)
      .sort({ 'stayMetrics.lifetimeSpending': -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Customer.countDocuments(query);

    res.status(200).json({
      success: true,
      message: 'Guest CRM directory fetched',
      data: customers,
      pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Single Guest Profile with Complete History
export const getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Guest patron not found', data: null });
    }

    const bookings = await Booking.find({ customerEmail: customer.email }).sort({ createdAt: -1 });
    const invoices = await Invoice.find({ customerName: customer.name }).sort({ createdAt: -1 });
    const complaints = await Complaint.find({ customer: customer._id }).sort({ createdAt: -1 });
    const reviews = await Review.find({ customer: customer._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Guest profile & stay timeline retrieved',
      data: {
        customer,
        history: {
          bookings,
          invoices,
          complaints,
          reviews,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// 3. Create Customer
export const createCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.create(req.body);

    const io = req.app.get('socketio');
    if (io) io.emit('customer:created', { customer });

    res.status(201).json({
      success: true,
      message: 'Guest profile created in CRM',
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update Customer Profile & KYC
export const updateCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Guest patron not found', data: null });
    }

    const io = req.app.get('socketio');
    if (io) {
      io.emit('customer:updated', { customer });
      if (req.body.flags?.isVIP) io.emit('customer:vip', { customer });
    }

    res.status(200).json({
      success: true,
      message: 'Guest CRM profile updated',
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Redeem Loyalty Reward Points (Part 2)
export const redeemLoyaltyPoints = async (req, res, next) => {
  try {
    const { pointsToRedeem, rewardDescription } = req.body;
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Guest not found', data: null });
    }

    if (customer.loyaltyPoints < pointsToRedeem) {
      return res.status(400).json({ success: false, message: 'Insufficient loyalty reward points', data: null });
    }

    customer.loyaltyPoints -= Number(pointsToRedeem);
    await customer.save();

    res.status(200).json({
      success: true,
      message: `Successfully redeemed ${pointsToRedeem} points for ${rewardDescription}!`,
      data: { remainingPoints: customer.loyaltyPoints },
    });
  } catch (error) {
    next(error);
  }
};

// 6. Complaints & Feedback Workflow (Part 6)
export const getComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, message: 'Complaints list retrieved', data: complaints });
  } catch (error) { next(error); }
};

export const createComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.create(req.body);

    const io = req.app.get('socketio');
    if (io) io.emit('customer:complaint', { complaint });

    res.status(201).json({ success: true, message: 'Support ticket issued', data: complaint });
  } catch (error) { next(error); }
};

export const updateComplaintStatus = async (req, res, next) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, message: 'Support ticket status updated', data: complaint });
  } catch (error) { next(error); }
};

// 7. Guest Reviews APIs
export const getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, message: 'Guest reviews fetched', data: reviews });
  } catch (error) { next(error); }
};

export const createReview = async (req, res, next) => {
  try {
    const review = await Review.create(req.body);

    const io = req.app.get('socketio');
    if (io) io.emit('customer:review_added', { review });

    res.status(201).json({ success: true, message: 'Review submitted', data: review });
  } catch (error) { next(error); }
};

// 8. CRM Aggregation Reports (Part 9)
export const getCustomerReports = async (req, res, next) => {
  try {
    const topGuests = await Customer.find().sort({ 'stayMetrics.lifetimeSpending': -1 }).limit(10);
    const vipCount = await Customer.countDocuments({ 'flags.isVIP': true });
    const totalPatrons = await Customer.countDocuments();

    res.status(200).json({
      success: true,
      message: 'CRM reporting analytics retrieved',
      data: {
        topGuests,
        vipCount,
        totalPatrons,
      },
    });
  } catch (error) { next(error); }
};
