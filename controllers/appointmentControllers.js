import Appointments from "../models/appointmentModel.js";
import Patients from "../models/patientModels.js";
import Doctors from "../models/doctorsModel.js";

const readAll = async (req, res) => {
    try{
        const appointments = await Appointments.find(filter)
        res.statusCode(200).send(`Appointments: ${appointments.filter.length}`)

    } catch (error) {
        console.error(error.message)
        res.statusCode(500).send(`Error: ${error.message}`)
    }
}

//appointments by id

export const readOne = async (req, res) => {
    const id = req.params;
    try{
        const appointment = await Appointments.findById(id)
        if(!id)
            res.statusCode(404).json({Error:"Appointment not found"})
        res.status(200).send(appointment)
    } catch (error) {
        console.error(error.message)
        res.statusCode(500).json({Message: "Server error try refreshing"})
    }
}

//Creating a new appointment
export const createOne = async (req, res) => {
    const { patientId, doctorId, date, time, reason,} = req.body
    try{
        const val1 = await Doctors.findById(doctorId)
        if(!val1)
            return res.statusCode(404).json({Error: "Doctor is not in the database"})
        if(val1) {
            const val2 = await Doctors.findOne({available: true})
            if(!val2)
                return res.statusCode(404).json({Error: "Doctor is currently unavailable"})
            if(val2) {
                const val3 = await Patients.findById(patientId)
                if(!val3)
                    return res.statusCode(404).json({Error: "Patient is not in the database"})
                if(val3) {
                    const newAppointment = new Appointments({
                        patientId,
                        doctorId,
                        date,
                        time,
                        reason,
                        status: 'pending'
                    })
                    const savedAppointment = newAppointment.save();
                    res.statusCode(201).json(savedAppointment)
                }
            }
        }
    } catch (error) {
        res.statusCode(500).send(error.message)
    }
}

//Updating the appoint schedule, by changing the status of the appoint
export const updateStatus = async (req, res) => {
    const id = req.params
    try{
        const appointments = await Appointments.findByIdAndUpdate(id)
        if(!id)
            res.statusCode(400).json({Message: "Enter a valid appointment Id"})
        res.statusCode(201).json(appointments)
    } catch (error) {
        return res.statusCode(500).send(error.message)
    }
}

//Deleting an appointment
export const deleteAppointment = async (req, res) => {
    const id = req.params
    try{
        const appointments = await Appointments.findByIdAndDelete(id)
        if(!id)
            res.statusCode(400).json({Message: "Enter a valid appointment Id to delete"})
        res.statusCode(201).json({messag:"Appointment Deleted successfully"})
    } catch (error) {
        return res.statusCode(500).send(error.message)
    }
}





