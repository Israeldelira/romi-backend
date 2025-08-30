import path from "path";
import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerOptions } from "swagger-ui-express";


export const swaggerOptions: SwaggerOptions = {
    definition: {
        openapi: "3.0.3",
        info: {
            title: "Backend ROMI API",
            version: "1.0.0",
            description:
                "API REST con arquitectura en capas (Service Layer) — Node.js + TypeScript + Express + MongoDB",
        },
        servers: [
            { url: "http://localhost:3000/api", description: "Desarrollo local" },
        ],
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    apis: [
        path.join(process.cwd(), "src/routes/**/*.ts"),
        path.join(process.cwd(), "src/dtos/**/*.ts")
    ]
}
export const swaggerSpec = swaggerJSDoc(swaggerOptions);
