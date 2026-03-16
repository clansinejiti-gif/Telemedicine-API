import mongoose from "mongoose";

const doctorsSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true,
        minLength: 5,
        maxLength: 50,
    },
    specialty:{
        type: String,
        required: true,
        trim: true,
    },
    available:{
        type: Boolean,
        default: true,
    },
    fee:{
        type: Number,
        required: true,
    },
    rating:{
        type: Number,
        required: true,
        default: 0,
    }
})

const Doctors = mongoose.model('Doctors', doctorsSchema)
export default Doctors;