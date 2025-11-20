import Incident from '../models/Incident.js';

export const reportIncident = async (req, res) => {
    const { type, description, location } = req.body;
    try {
        const incident = await Incident.create({ user: req.user.id, type, description, location });
        res.status(201).json(incident);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getIncidents = async (req, res) => {
    try {
        const incidents = await Incident.find().populate('user', 'username');
        res.json(incidents);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
