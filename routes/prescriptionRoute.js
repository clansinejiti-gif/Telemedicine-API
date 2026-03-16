import express from 'express';
import {
    createPrescription,
    getAllPrescriptions,
    getPrescriptionById,
    deletePrescription,
    updatePrescription
} from '../controllers/prescriptionController.js';

const router = express.Router();

router.get('/', getAllPrescriptions); // Handles both "all" and "?patientId="


router.get('/:id', getPrescriptionById);


router.post('/', createPrescription);


router.patch('/:id', updatePrescription);


router.delete('/:id', deletePrescription);

export default router;
