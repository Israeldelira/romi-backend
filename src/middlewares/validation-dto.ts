import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { NextFunction } from "express";
import { Request, Response } from 'express';
import { ApiResponse } from "../interfaces/apiResponse";

export function validateDto<T extends object>(DtoClass: new () => T) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validar Content-Type
      if (!req.is("application/json")) {
        const body: ApiResponse<never> = {
          success: false,
          statusCode: 415,
          message: "Content-Type inválido",
          error: {
            error: "Usa 'Content-Type: application/json'",
            details: { received: req.get("content-type") ?? null },
          },
        };
        return res.status(415).json(body);
      }

      // Transformar el body a instancia del DTO
      const dto = plainToInstance(DtoClass, req.body ?? {}, {
        enableImplicitConversion: true,
      });

      // Validar DTO
      const errors = await validate(dto, {
        whitelist: true,
        forbidNonWhitelisted: true,
        forbidUnknownValues: true,
      });

      // Si hay errores de validación
      if (errors.length) {
        const body: ApiResponse<never> = {
          success: false,
          statusCode: 400,
          message: "Error de validación",
          error: {
            error: "Revisa los campos enviados, algunos son inválidos o faltan",
            details: errors.map((e) => ({
              property: e.property,
              value: (e as any).value,
              constraints: e.constraints ?? {},
            })),
          },
        };
        return res.status(400).json(body);
      }

      // Si todo es válido, actualizamos el body
      req.body = dto as any;
      next();
    } catch (err: any) {
      console.error("Error en validación DTO:", err);

      const body: ApiResponse<never> = {
        success: false,
        statusCode: 500,
        message: "Error interno de validación",
        error: {
          error: "Ocurrió un problema inesperado durante la validación",
          details: err,
        },
      };
      return res.status(500).json(body);
    }
  };
}