import express from 'express'
import 'dotenv/config'

import connectToDatabase from './db/db.js'
import doctorsRoute from "./routes/doctorsRoute.js";
import patientRoute from "./routes/patientRoute.js";
import appointmentRoute from './routes/appointmentRoute.js'


const app = express();

app.use(express.json())

app.use('/api/v1/doctors', doctorsRoute)

app.use('/api/patients', patientRoute)

app.use('/api/appointments', appointmentRoute)

app.get('/', (req, res)=> {
    res.send("Welcome to the Tele-Medicine API Tracker site ");
});


await connectToDatabase;
const port1 = process.env.PORT;
const port = parseInt(port1)
try{const server = app.listen(port, '0.0.0.0', () => {
    console.log(`CRUD API is running on http://localhost:${port}`)
});
    server.on('error', (err) =>{
        console.log("Server Error: ",err.message)
    });
} catch (error) {
    console.error(err.message)
}

export default app;