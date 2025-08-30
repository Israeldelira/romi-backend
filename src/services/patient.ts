import { PatientModel } from "../models/patient";

async function getAllPatients() {
    return PatientModel.find().sort({ createdAt: -1 }).lean();
}
async function createPatient(data: { name: string; age: number; symptoms: string }) {
   return await PatientModel.create(data);
}
export {
    getAllPatients,
    createPatient
};