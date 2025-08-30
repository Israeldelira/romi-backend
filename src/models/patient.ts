import { Schema, model } from "mongoose";

const patientSchema = new Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    symptoms: { type: String, required: true }
}, { timestamps: true });
export const PatientModel = model('Patient', patientSchema);