import express from "express";
import Router from "express";
import { createPatient, getAll, getOne, updatePatient, deletePatient } from "../controllers/patientsController.js";


const router = Router();


//Creating patients
router.post('/', createPatient)


//Reading patients from db
router.get('/', getAll)


//Reading a patient from db by id
router.get('/:id', getOne)


//Updating existing doctor by id
router.patch('/:id', updatePatient)

//Deleting patient
router.delete('/:id', deletePatient())


export default router;