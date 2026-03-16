import {Patients} from "../models/patientModels.js";


// Adding a new patient to the database
export const createPatient = async (req, res) => {
    const {name, email, medicalHistory } = req.body;
    try{
        if(!name || !email || !medicalHistory)
            res.statusCode(400).send('Error: missing field try again')
        const check = await  Patients.find(email)
            if(check)
                res.statusCode(409).send('Email exists: ',check)
            if(!check) {
                const newPatient = Patients({
                    name,
                    email,
                    medicalHistory
                });

                const savedPatient = await newPatient.save()
                res.statusCode(201).send(savedPatient);
            }

    } catch (error) {
        console.error(error.message)
        res.status(500).json({ error: "Could not save Patient's record", details: error.message });
    }
}


// Getting patients from the database
export const getAll = async (req, res) => {
    try{
        const patients = await Patients.find()
        res.send(patients)
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
}

// Getting a patient from the database by Ids
export const getOne = async (req, res) => {
    try{
        const id = req.params;
        if(!id)
            res.statusCode(404).json({Error: 'Id required or Not correct'})
        const patients = await Patients.findById(id)
        res.send(patients)
    } catch (error) {
        console.error(error.message)
        res.status(500).json({ error: "Server error" });
    }
}


//Updating a doctors credentials
export const updatePatient = async (req, res) => {
    try{
        const {id} = req.params;

        const patients   = Patients.findByIdAndUpdate(id)
        if(!patients)
            res.statusCode(404).json({Message: `Patient not in db, add details http://localhost:${process.env.PORT}/api/v1/patients/ `})
        res.statusCode(201).send(patients);
    } catch (error) {
        console.error(error.message)
        res.statusCode(500).json({Error: "Server error try refreshing"})
    }
}


export const deletePatient = async (req, res) => {
    try{
        const {id} = req.params;

        const patients = Patients.findByIdAndDelete(id)
        if(!patients)
            res.statusCode(400).json({Message: "Patient does not exists"})
        res.statusCode(200).send(`Patient with Id: ${req.params} has been deleted Successfully`);
    } catch (error) {
        console.error(error.message)
        res.statusCode(500).json({Error: "Server error try refreshing"})
    }
}