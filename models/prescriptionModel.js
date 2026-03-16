import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId, ref: 'Patient',
        required: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId, ref: 'Doctor',
        required: true
    },
    medications: [{
        name: {
            type: String,
            required: true
        },
        dosage: {
            type: String,
            required: true
        }, // e.g., "500mg"
        frequency: {
            type: String,
            required: true
        } // e.g., "Twice daily"
    }],
    dateIssued: { type: Date, default: Date.now }
});

export const Prescription = mongoose.model('Prescription', prescriptionSchema);