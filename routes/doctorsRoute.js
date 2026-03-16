import express from "express";
import Router from "express";
import {createDoctor, getAllByQuery, getOne, updateDoctor} from "../controllers/doctorsControllers.js";


const router = express.Router();


//Creating doctors
router.post('/', createDoctor)


//Reading doctors from db
router.get('/', getAllByQuery)


//Reading a doctor from db by id
router.get('/:id', getOne)


//Updating existing doctor by id
router.patch('/:id', updateDoctor)

export default router;