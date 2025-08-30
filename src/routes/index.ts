
import { Router } from 'express';
import patientRoutes from "./patient";

let router = Router();

router.use('/v1/patient', patientRoutes);

export default router;
