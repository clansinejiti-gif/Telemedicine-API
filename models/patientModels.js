import mongoose from 'mongoose'

const patientSchema= new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, 'Invalid email'],
    },
    medicalHistory:{
        type: String,
        required: true,
    },
}, {
    timestamps: true,
    versionKey: false,
})

const Patients = mongoose.model('Patients', patientSchema);
export default Patients;