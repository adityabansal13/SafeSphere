import mongoose from 'mongoose';

const safetyDataSchema = new mongoose.Schema({
    area: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    rating: { type: Number, required: true },
    reviews: { type: Number, default: 0 },
});

export default mongoose.model('SafetyData', safetyDataSchema);
