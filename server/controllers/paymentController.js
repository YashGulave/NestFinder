import Razorpay from 'razorpay';
import crypto from 'crypto';
import Booking from '../models/Booking.js';

let razorpay;
try {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
} catch {
  razorpay = null;
}

// @desc    Create Razorpay order for token payment
// @route   POST /api/payments/create-order
export const createOrder = async (req, res) => {
  try {
    const { bookingId, amount } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const tokenAmount = amount || booking.tokenAmount || 500;

    // If Razorpay not configured, return mock order for demo
    if (!razorpay || !process.env.RAZORPAY_KEY_ID?.startsWith('rzp_')) {
      return res.json({
        orderId: `order_mock_${Date.now()}`,
        amount: tokenAmount * 100,
        currency: 'INR',
        key: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock',
        mock: true,
      });
    }

    const order = await razorpay.orders.create({
      amount: tokenAmount * 100,
      currency: 'INR',
      receipt: `booking_${bookingId}`,
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify Razorpay payment
// @route   POST /api/payments/verify
export const verifyPayment = async (req, res) => {
  try {
    const {
      bookingId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      mock,
    } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Mock payment verification for demo
    if (mock) {
      booking.paymentStatus = 'paid';
      booking.paymentId = `pay_mock_${Date.now()}`;
      booking.status = 'confirmed';
      await booking.save();
      return res.json({ message: 'Payment verified (demo mode)', booking });
    }

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    booking.paymentStatus = 'paid';
    booking.paymentId = razorpay_payment_id;
    booking.status = 'confirmed';
    await booking.save();

    res.json({ message: 'Payment verified successfully', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
