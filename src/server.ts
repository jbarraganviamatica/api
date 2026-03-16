import ServidorExpress from './server/servidorExpress';
import cors from 'cors';
import helmet from 'helmet';
import { rutasOpciones } from './modules/routes';
import express from 'express';
import {
    Request,
    Response,
    NextFunction
} from 'express';
import { ValidationError } from 'express-validation';
import { CodigoHttpEnum } from './enum/codigosHttpEnum';
import { tokenMdw } from './middlewares/tokenMdw';
import { conexionMdw } from './middlewares/conexionMdw';
import { elasticsearch } from '@viamatica/mv3-lib-logs';
import { GRABAR_LOG } from './globals/configuracion/environment';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger/swaggerConfig';

const server = new ServidorExpress();

server.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

server.app.use("*", cors());
server.app.use("*", helmet());

server.app.use(express.json({ limit: '50mb' }));
server.app.use(express.urlencoded({ extended: true, limit: '50mb' }));

process.env.TZ = 'America/Guayaquil';

server.app.use(tokenMdw);
server.app.use(conexionMdw);

const wrapperError = (
    req: Request,
    res: Response,
    statusCode: number,
    message: string
): void => {
    res.status(statusCode).json({
        msj            : message,
        data           : null,
        publicKey      : '',
        publicKeyValido: false,
        tokenValido    : false
    });
};

const handleErrors = (): void => {
    server.app.use((_req: Request, res: Response) =>
        wrapperError(
            _req, 
            res, 
            CodigoHttpEnum.NotFound, 
            'No encontrado'
        ),
    );

    server.app.use(
        async (err: any, _req: Request, res: Response, _next: NextFunction) => {
            
            if(GRABAR_LOG){
                const objEmpresa = {
                    keyAutorizacion: global.usuarioSistema.keyAutorizacion,
                    codEmpresa: global.usuarioSistema.codEmpresa
                };
                
                const error = {
                    timestamp   : new Date,
                    agent       : _req.headers['user-agent'],
                    clienteIp   : _req.ip,
                    host        : _req.headers.host,
                    method      : _req.method,
                    status      : res.statusCode,
                    url         : _req.url,
                    query       : null,
                    body        : null,
                    strQuery    : JSON.stringify(_req.query),
                    strBody     : JSON.stringify(_req.body),
                    err,
                    errException: ''
                };

                await elasticsearch.errorLog(error, objEmpresa);
            }

            if (
                [
                    "ForbiddenException",
                    "HttpException",
                    "AuthenticationException",
                ].includes(err.constructor.name)
            )
                return wrapperError(
                    _req, 
                    res, 
                    err.status, 
                    err.message
                );

            if (err instanceof ValidationError) {
                const message = Object.values(err.details)
                    .reduce((a, v) => {
                        a.push(...v.map((i: any) => i.message));
                        return a;
                    }, [])
                    .join(" ");
                return wrapperError(
                    _req, 
                    res, 
                    err.statusCode, 
                    message
                );
            }

            return wrapperError(
                _req, 
                res, 
                CodigoHttpEnum.InternalServerError, 
                err.message
            );
        }
    );
};

rutasOpciones(server);
handleErrors();

server.start();