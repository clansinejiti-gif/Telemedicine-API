import { Prescription } from '../models/prescriptionModel.js';
import { Appointments } from '../models/appointmentModel.js';

// GET /api/prescriptions (Handles filtering by patientId)
export const getAllPrescriptions = async (req, res) => {
    try {
        const { patientId } = req.query;
        const filter = patientId ? { patientId } : {};
        const prescriptions = await Prescription.find(filter);
        res.status(200).json(prescriptions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /api/prescriptions/:id (With embedded appointment details)
export const getPrescriptionById = async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id)
            .populate('appointmentId'); // "Embedded" details from the appointment

        if (!prescription) return res.status(404).json({ error: "Not found" });
        res.status(200).json(prescription);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST /api/prescriptions (The "Completed" check logic)
export const createPrescription = async (req, res) => {
    try {
        const { appointmentId, medications } = req.body;

        const appointment = await Appointments.findById(appointmentId);
        if (!appointment) return res.status(404).json({ error: "Appointment not found" });

        // Logic from Question 37: Only allow if "completed"
        if (appointment.status !== 'completed') {
            return res.status(400).json({
                error: `Cannot issue prescription. Appointment status is ${appointment.status}, not 'completed'.`
            });
        }

        const newPrescription = new Prescription({
            appointmentId,
            patientId: appointment.patientId, // Logic from Question 36
            doctorId: appointment.doctorId,
            medications
        });

        await newPrescription.save();
        res.status(201).json(newPrescription);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// PATCH /api/prescriptions/:id
export const updatePrescription = async (req, res) => {
    try {
        const updated = await Prescription.findByIdAndUpdate(
            req.params.id,
            { medications: req.body.medications },
            { new: true }
        );
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE /api/prescriptions/:id
export const deletePrescription = async (req, res) => {
    try {
        await Prescription.findByIdAndDelete(req.params.id);
        res.status(204).send(); // 204 No Content
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};