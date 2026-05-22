import mongoose from 'mongoose';

const ListingSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['book', 'accommodation', 'note', 'pyq'],
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, default: 0 },
    currency: { type: String, default: 'INR' },
    images: [{ type: String }],
    pdfUrl: { type: String, default: '' },

    // Book-specific
    author: { type: String, default: '' },
    isbn: { type: String, default: '' },
    edition: { type: String, default: '' },
    condition: {
      type: String,
      enum: ['new', 'like-new', 'good', 'fair', 'poor'],
      default: 'good',
    },
    subject: { type: String, default: '' },

    // Accommodation-specific
    location: { type: String, default: '' },
    rent: { type: Number, default: 0 },
    amenities: [{ type: String }],
    roomType: {
      type: String,
      enum: ['single', 'shared', 'studio', '1bhk', '2bhk', 'other'],
      default: 'single',
    },
    availableFrom: { type: Date },

    // PYQ-specific
    year: { type: Number },
    examName: { type: String, default: '' },
    university: { type: String, default: '' },

    // Contact
    contactEmail: { type: String, default: '' },
    contactPhone: { type: String, default: '' },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ownerName: { type: String, default: '' },
    status: {
      type: String,
      enum: ['active', 'sold', 'archived'],
      default: 'active',
    },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ListingSchema.index({ title: 'text', description: 'text', subject: 'text', location: 'text' });

export default mongoose.models.Listing || mongoose.model('Listing', ListingSchema);
