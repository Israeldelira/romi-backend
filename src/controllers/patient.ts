
import { Request, Response } from 'express';
import { getAllPatients, createPatient } from "../services/patient";
import { CreatePatientDto } from "../dtos/patient.dto";
import { ApiResponse } from '../interfaces/apiResponse';
export const PatientController = {
  async createPatient(req: Request, res: Response): Promise<void> {
    try {
      const dto = req.body as CreatePatientDto;

      const created = await createPatient({
        name: dto.name,
        age: dto.age,
        symptoms: dto.symptoms,
      });

      const statusCode = 201;
      const response: ApiResponse<typeof created> = {
        success: true,
        message: "Paciente creado exitosamente",
        data: created,
        statusCode,
      };

      res.status(statusCode).json(response);
    } catch (err) {
      console.error("Error al crear paciente:", err);

      const statusCode = 500;
      const response: ApiResponse<null> = {
        success: false,
        message: "Error al crear paciente",
        error: {
          error: "No se pudo crear el paciente",
          details: err instanceof Error ? err.message : err,
        },
        statusCode,
      };

      res.status(statusCode).json(response);
    }
  },

  async getAllPatients(_req: Request, res: Response): Promise<void> {
    try {
      const patients = await getAllPatients();

      const statusCode = 200;
      const response: ApiResponse<typeof patients> = {
        success: true,
        message: "Lista de pacientes obtenida",
        data: patients,
        statusCode,
      };

      res.status(statusCode).json(response);
    } catch (err) {
      const statusCode = 500;
      const response: ApiResponse<null> = {
        success: false,
        message: "Ocurrio un error al obtener la lista de pacientes",
        error: {
          error: "No se pudieron obtener los pacientes",
          details: err instanceof Error ? err.message : err,
        },
        statusCode,
      };

      res.status(statusCode).json(response);
    }
  },
};