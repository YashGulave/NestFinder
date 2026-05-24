import PDFDocument from 'pdfkit';
import Property from '../models/Property.js';
import User from '../models/User.js';
import Booking from '../models/Booking.js';

// @desc    Generate rental agreement PDF
// @route   GET /api/pdf/agreement/:bookingId
export const generateAgreement = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.bookingId)
      .populate('propertyId')
      .populate('userId', 'name email phone')
      .populate('ownerId', 'name email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const property = booking.propertyId;
    const tenant = booking.userId;
    const owner = booking.ownerId;

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=rental-agreement-${booking._id}.pdf`
    );

    doc.pipe(res);

    // Header
    doc.fontSize(22).text('RENTAL AGREEMENT', { align: 'center' });
    doc.moveDown();
    doc.fontSize(10).text(`Agreement ID: NF-${booking._id}`, { align: 'center' });
    doc.text(`Date: ${new Date().toLocaleDateString('en-IN')}`, { align: 'center' });
    doc.moveDown(2);

    // Parties
    doc.fontSize(14).text('PARTIES TO THE AGREEMENT', { underline: true });
    doc.moveDown(0.5);
    doc.fontSize(11);
    doc.text(`LANDLORD/OWNER: ${owner.name}`);
    doc.text(`Email: ${owner.email} | Phone: ${owner.phone || 'N/A'}`);
    doc.moveDown();
    doc.text(`TENANT: ${tenant.name}`);
    doc.text(`Email: ${tenant.email} | Phone: ${tenant.phone || 'N/A'}`);
    doc.moveDown(2);

    // Property Details
    doc.fontSize(14).text('PROPERTY DETAILS', { underline: true });
    doc.moveDown(0.5);
    doc.fontSize(11);
    doc.text(`Title: ${property.title}`);
    doc.text(`Address: ${property.locality}, ${property.city}`);
    doc.text(`Type: ${property.category} | BHK: ${property.bhk}`);
    doc.text(`Furnishing: ${property.furnishing}`);
    doc.text(`Monthly Rent: ₹${property.price.toLocaleString('en-IN')}`);
    doc.moveDown(2);

    // Terms
    doc.fontSize(14).text('TERMS AND CONDITIONS', { underline: true });
    doc.moveDown(0.5);
    doc.fontSize(11);
    const terms = [
      '1. The Tenant agrees to pay rent on or before the 5th of every month.',
      '2. A security deposit equivalent to one month rent is payable upon signing.',
      '3. The Tenant shall not sublet the property without written consent.',
      '4. The Tenant shall maintain the property in good condition.',
      '5. Either party may terminate with 30 days written notice.',
      '6. Utilities (electricity, water, gas) are borne by the Tenant unless stated otherwise.',
      '7. Any structural repairs are the responsibility of the Owner.',
      '8. This agreement is governed by the laws of India.',
    ];
    terms.forEach((term) => {
      doc.text(term);
      doc.moveDown(0.3);
    });

    doc.moveDown(2);

    // Signatures
    doc.fontSize(14).text('SIGNATURES', { underline: true });
    doc.moveDown(2);
    doc.fontSize(11);
    doc.text('_________________________          _________________________');
    doc.text(`Landlord: ${owner.name}                    Tenant: ${tenant.name}`);
    doc.moveDown();
    doc.text(`Date: _______________                    Date: _______________`);

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
