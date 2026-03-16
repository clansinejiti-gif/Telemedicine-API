import express from "express";

import Router from "express";

import {readAll, readOne, createOne, updateStatus, deleteAppointment} from '../controllers/appointmentControllers.js'

const router = express.Router()


//readAll Appointments
router.get('/', readAll)

//Get a specific appointment
router.get('/:id', readOne)

//Adding a new appointment to the database
router.post('/', createOne)

//updating an appointment
router.patch('/:id/status', updateStatus)

//Deleting an appointment
router.delete('/:id', deleteAppointment)


export default router