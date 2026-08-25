import mongoose from 'mongoose';

const roomCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      unique: true,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Base price per night is required'],
      min: 0,
    },
    capacity: {
      adults: { type: Number, default: 2 },
      children: { type: Number, default: 1 },
    },
    description: {
      type: String,
      default: '',
    },
    amenities: [String],
    images: [String],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const RoomCategory = mongoose.model('RoomCategory', roomCategorySchema);
