import mongoose from 'mongoose';

const incidentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
});

export default mongoose.model('Incident', incidentSchema);
