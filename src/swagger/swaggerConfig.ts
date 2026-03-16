import swaggerJsdoc from 'swagger-jsdoc';
import path from 'path';
import { MS_PUERTO } from '../globals/configuracion/environment';

const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'ms-financiero API',
            version: '1.0.0',
            description: 'Microservicio Financiero — Murano V3'
        },
        servers: [
            {
                url: `http://localhost:${MS_PUERTO}`,
                description: 'Servidor local'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{ bearerAuth: [] }]
    },
    apis: [path.join(__dirname, '..', 'modules', '**', '*routes*.js')]
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
