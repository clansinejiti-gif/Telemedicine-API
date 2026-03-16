import Doctors from "../models/doctorsModel.js";


// Adding a new Doctor to the database
export const createDoctor = async (req, res) =>{
     const {name, specialty, available, fee, rating} = req.body
    try{
         if(!name || !specialty || !fee)
             res.statusCode(400).send('Error: missing field try again')
        const newDoctor = Doctors({
            name,
            specialty,
            available,
            fee: parseInt(fee),
            rating: parseFloat(rating) || 0
        })

        const savedDoctor = await newDoctor.save()
        res.statusCode(201).send(savedDoctor);

    } catch (error) {
         console.error(error.message)
        res.status(500).json({ error: "Could not save doctor's", details: error.message });
    }
}


// Getting doctors from the database
export const getAllByQuery = async (req, res) => {
   try{
       const {available, specialty} = req.query;
       if(available) {
           const doctors = await Doctors.find(available)
           res.statusCode(200).json({doctors: Doctors.length})
       }
       if(specialty) {
           const doctor = await Doctors.find({specialty: {$regex: 'search Term', $options: 'i'}})
           res.statusCode(200).json({doctors: Doctors.length})
       }
       res.send(doctors);
} catch (error) {
    res.status(500).json({ error: "Server error" });
}
}

// Getting a doctor from the database by Ids
export const getOne = async (req, res) => {
    try{
        const id = req.params;
        if(!id)
            res.statusCode(404).json({Error: 'Id required or Not correct'})
        const doctors = await Doctors.findById(id)
            res.send(doctors)
    } catch (error) {
        console.error(error.message)
        res.status(500).json({ error: "Server error" });
    }
}


//Updating a doctors credentials
export const updateDoctor = async (req, res) => {
    try{
        const {id} = req.params;

        const doctors = Doctors.findByIdAndUpdate(id)
        if(!doctors)
            res.statusCode(404).json({Message: `Doctor not found try enrolling at http://localhost:${process.env.PORT}/api/v1/doctors/ `})
        res.statusCode(201).send(doctors);
    } catch (error) {
        console.error(error.message)
        res.statusCode(500).json({Error: "Server error try refreshing"})
    }
}


export const deleteDoctor = async (req, res) => {
    try{
        const {id} = req.params;

        const doctors = Doctors.findByIdAndDelete(id)
        if(!doctors)
            res.statusCode(400).json({Message: "Doctor does not exists"})
        res.statusCode(200).send(`Doctor with Id: ${req.params} has been deleted Successfully`);
    } catch (error) {
        console.error(error.message)
        res.statusCode(500).json({Error: "Server error try refreshing"})
    }
}