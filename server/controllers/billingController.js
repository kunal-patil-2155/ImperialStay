import { Invoice } from '../models/Invoice.js';
import { Expense } from '../models/Expense.js';
import { Booking } from '../models/Booking.js';
import PDFDocument from 'pdfkit';

// 1. Get Invoices List with Filters
export const getInvoices = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 50 } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { invoiceNumber: { $regex: search, $options: 'i' } },
        { customerName: { $regex: search, $options: 'i' } },
        { bookingNumber: { $regex: search, $options: 'i' } },
        { roomNumber: { $regex: search, $options: 'i' } },
      ];
    }
    if (status && status !== 'all') query.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const invoices = await Invoice.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Invoice.countDocuments(query);

    res.status(200).json({
      success: true,
      message: 'Tax invoices retrieved',
      data: invoices,
      pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Create GST & Luxury Tax Invoice
export const createInvoice = async (req, res, next) => {
  try {
    const { customerName, customerEmail, bookingNumber, roomNumber, items, paymentMethod } = req.body;

    const subtotal = items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
    const gstAmount = subtotal * 0.18;
    const luxuryTaxAmount = subtotal * 0.05;
    const serviceChargeAmount = subtotal * 0.10;
    const grandTotal = subtotal + gstAmount + luxuryTaxAmount + serviceChargeAmount;

    const invNum = `INV-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const invoice = await Invoice.create({
      invoiceNumber: invNum,
      customerName,
      customerEmail,
      bookingNumber,
      roomNumber,
      items,
      financials: {
        subtotal,
        gstAmount,
        luxuryTaxAmount,
        serviceChargeAmount,
        grandTotal,
        paidAmount: grandTotal,
        pendingAmount: 0,
      },
      status: 'Paid',
      payments: [
        {
          paymentMethod: paymentMethod || 'Credit Card',
          transactionId: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
          amount: grandTotal,
        },
      ],
      qrCode: `QR-INV-${invNum}-ROYAL-GST`,
      createdBy: req.user?._id,
    });

    const io = req.app.get('socketio');
    if (io) {
      io.emit('invoice:created', { invoice });
      io.emit('invoice:paid', { invoice });
    }

    res.status(201).json({
      success: true,
      message: `GST Tax Invoice ${invNum} generated`,
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Record Payment & Settle Invoice (Part 2)
export const recordPayment = async (req, res, next) => {
  try {
    const { amount, paymentMethod, transactionId } = req.body;
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found', data: null });
    }

    invoice.payments.push({
      paymentMethod: paymentMethod || 'UPI / Card',
      transactionId: transactionId || `TXN-${Date.now()}`,
      amount: Number(amount),
    });

    invoice.financials.paidAmount += Number(amount);
    invoice.financials.pendingAmount = Math.max(0, invoice.financials.grandTotal - invoice.financials.paidAmount);

    if (invoice.financials.pendingAmount === 0) {
      invoice.status = 'Paid';
    } else {
      invoice.status = 'Partially Paid';
    }

    await invoice.save();

    const io = req.app.get('socketio');
    if (io) io.emit('payment:received', { invoice, amount });

    res.status(200).json({
      success: true,
      message: `Payment of $${amount} recorded for Invoice ${invoice.invoiceNumber}`,
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Generate PDFKit Tax Invoice Stream (Part 13)
export const generateInvoicePdf = async (req, res, next) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Invoice-${invoice.invoiceNumber}.pdf`);

    doc.pipe(res);

    // Header
    doc.fontSize(22).fillColor('#D4AF37').text('IMPERIALSTAY LUXURY RESORT & SPA', { align: 'left' });
    doc.fontSize(10).fillColor('#64748B').text('77 Royal Palms Ocean Drive, Beverly Hills, CA 90210 | GSTIN: 22AAAAA0000A1Z5');
    doc.moveDown();

    doc.fontSize(16).fillColor('#0F172A').text(`TAX INVOICE: ${invoice.invoiceNumber}`, { align: 'right' });
    doc.fontSize(10).text(`Date: ${new Date(invoice.invoiceDate).toLocaleDateString()}`, { align: 'right' });
    doc.moveDown();

    // Customer & Room Details
    doc.fontSize(12).fillColor('#0F172A').text(`Billed To: ${invoice.customerName}`);
    doc.fontSize(10).fillColor('#64748B').text(`Folio Ref: ${invoice.bookingNumber || 'N/A'} | Suite #: ${invoice.roomNumber || 'N/A'}`);
    doc.moveDown();

    // Table Header
    doc.fontSize(10).fillColor('#0F172A').text('Item Description', 50, 200);
    doc.text('Qty', 300, 200);
    doc.text('Unit Price', 380, 200);
    doc.text('Amount', 480, 200);
    doc.moveTo(50, 215).lineTo(550, 215).stroke('#CBD5E1');

    let y = 225;
    invoice.items.forEach((item) => {
      doc.text(item.description, 50, y);
      doc.text(String(item.quantity), 300, y);
      doc.text(`$${item.unitPrice}`, 380, y);
      doc.text(`$${item.amount}`, 480, y);
      y += 20;
    });

    doc.moveTo(50, y).lineTo(550, y).stroke('#CBD5E1');
    y += 15;

    // Financial Totals
    doc.text(`Subtotal: $${invoice.financials.subtotal}`, 380, y); y += 15;
    doc.text(`GST (18%): $${invoice.financials.gstAmount}`, 380, y); y += 15;
    doc.text(`Luxury Cess (5%): $${invoice.financials.luxuryTaxAmount}`, 380, y); y += 15;
    doc.fontSize(12).fillColor('#D4AF37').text(`Grand Total: $${invoice.financials.grandTotal}`, 380, y);

    doc.end();
  } catch (error) {
    next(error);
  }
};

// 5. Expense Management Controllers (Part 3)
export const getExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find().sort({ paidDate: -1 });
    res.status(200).json({ success: true, message: 'Expenses ledger fetched', data: expenses });
  } catch (error) { next(error); }
};

export const createExpense = async (req, res, next) => {
  try {
    const expense = await Expense.create(req.body);

    const io = req.app.get('socketio');
    if (io) io.emit('expense:added', { expense });

    res.status(201).json({ success: true, message: 'Expense entry logged', data: expense });
  } catch (error) { next(error); }
};

// 6. SAP / Oracle Financials Analytics Aggregation (Part 4, 5, 6, 9)
export const getFinancialAnalytics = async (req, res, next) => {
  try {
    const invoices = await Invoice.find({ status: 'Paid' });
    const expenses = await Expense.find({ status: 'Paid' });

    const totalRevenue = invoices.reduce((acc, inv) => acc + inv.financials.grandTotal, 0);
    const totalGstCollected = invoices.reduce((acc, inv) => acc + inv.financials.gstAmount, 0);
    const totalExpenses = expenses.reduce((acc, exp) => acc + exp.amount, 0);
    const netOperatingProfit = totalRevenue - totalExpenses;

    res.status(200).json({
      success: true,
      message: 'Financial ledger & SAP P&L analytics retrieved',
      data: {
        totalRevenue,
        totalGstCollected,
        totalExpenses,
        netOperatingProfit,
        roomRevenue: totalRevenue * 0.65,
        diningRevenue: totalRevenue * 0.20,
        spaRevenue: totalRevenue * 0.10,
        laundryRevenue: totalRevenue * 0.05,
      },
    });
  } catch (error) { next(error); }
};
