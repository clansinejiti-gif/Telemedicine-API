import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patients',
        required: true
    },
    doctorId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctors',
        required: true
    },
    date:{
        type: Date,
        required: true,
    },
    time:{
        type: Date,
        required: false,
    },
    reason:{
        type: String,
        required: true,
        minLength: 5
    },
    status:{
        required: true,
        type: String,
        enum: ['pending', 'confirmed', 'completed', 'cancelled'],
        default: 'pending'
    },
},
    {
        timestamps: true
    })

const Appointments = mongoose.model('Appointments', appointmentSchema)
export default Appointments