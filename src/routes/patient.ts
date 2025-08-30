import { Router } from 'express';   
import { PatientController } from '../controllers/patient';
import { validateDto } from '../middlewares/validation-dto';
import { CreatePatientDto } from '../dtos/patient.dto';
const router = Router();

/**
 * @swagger
 * tags:
 *   name: Patients
 *   description: API para gestionar pacientes
 */

/**
 * @swagger
 * /v1/patient:
 *   get:
 *     summary: Obtener todos los pacientes
 *     description: Retorna la lista completa de pacientes registrados.
 *     tags: [Patients]
 *     responses:
 *       200:
 *         description: Lista de pacientes obtenida exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Lista de pacientes obtenida"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "66d3a91e7b1f9b001e2e1123"
 *                       name:
 *                         type: string
 *                         example: "Juan Pérez"
 *                       age:
 *                         type: number
 *                         example: 35
 *                       symptoms:
 *                         type: string
 *                         example: "Dolor de cabeza"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-08-30T14:45:21.000Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-08-30T14:45:21.000Z"
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *       500:
 *         description: Error interno al obtener pacientes.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Ocurrio un error al obtener la lista de pacientes"
 *                 error:
 *                   type: object
 *                   properties:
 *                     error:
 *                       type: string
 *                       example: "No se pudieron obtener los pacientes"
 *                     details:
 *                       type: string
 *                       example: "Timeout exceeded while querying MongoDB"
 *                 statusCode:
 *                   type: integer
 *                   example: 500
 */
router.get("/", PatientController.getAllPatients);

/**
 * @swagger
 * /v1/patient:
 *   post:
 *     summary: Crear un nuevo paciente
 *     description: Registra un nuevo paciente en la base de datos.
 *     tags: [Patients]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreatePatientDto'
 *     responses:
 *       201:
 *         description: Paciente creado exitosamente.
 */
router.post("/", validateDto(CreatePatientDto), PatientController.createPatient);

export default router;