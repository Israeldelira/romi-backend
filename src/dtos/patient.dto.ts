import { Type } from "class-transformer";
import { IsString, MaxLength, IsInt, Min, Max, IsNotEmpty } from "class-validator";
import "reflect-metadata";

/**
 * @swagger
 * components:
 *   schemas:
 *     CreatePatientDto:
 *       type: object
 *       required:
 *         - name
 *         - age
 *         - symptoms
 *       properties:
 *         name:
 *           type: string
 *           example: Juan Pérez
 *         age:
 *           type: number
 *           example: 35
 *         symptoms:
 *           type: string
 *           example: Dolor de cabeza
 */
export class CreatePatientDto {
    @IsNotEmpty({ message: "El nombre es obligatorio" })
    @IsString({ message: "El nombre debe ser una cadena de texto" })
    @MaxLength(200, { message: "El nombre no puede tener más de 200 caracteres" })
    name!: string;

     @IsNotEmpty({ message: "La edad es obligatoria" })
    @Type(() => Number)
    @IsInt({ message: "La edad debe ser un número entero" })
    @Min(0)
    @Max(150)
    age!: number;

    @IsNotEmpty({ message: "El sintoma es obligatorio" })
    @IsString({ message: "El sintoma debe ser una cadena de texto" })
    @MaxLength(500)
    symptoms!: string;
}