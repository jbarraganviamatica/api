import { RespEndpointInterface } from "../interfaces/configuracion/respEndpoint.interface";
import { Request, Response } from "express";
import { TRANSACCION_EXITOSA } from "../globals/seguridad/mensajes";
import { 
    REDIS_IP,
    REDIS_PUERTO,
    REDIS_USUARIO,
    REDIS_CONTRASENIA
} from "../globals/configuracion/environment";
import _ from 'lodash';
import { CodigoHttpEnum } from "../enum/codigosHttpEnum";
import { PayloadRegistrarKeyCacheInterface } from '../interfaces/configuracion/redis.interface';
import { registrarKey } from "@viamatica/mv3-lib-seg-accesos-sistema";
import { elasticsearch } from "@viamatica/mv3-lib-logs";
import { GRABAR_LOG } from '../globals/configuracion/environment';

export default class RespEndpointHelper {
    
    private respEndpoint: RespEndpointInterface = {
        msj            : '',
        data           : null,
        publicKey      : '',
        publicKeyValido: false,
        tokenValido    : false
    };

    async success(
        req: Request,
        res: Response,
        data: any,
        observacion?: string
    ) {
        this.respEndpoint.msj             = TRANSACCION_EXITOSA;
        this.respEndpoint.data            = data;
        this.respEndpoint.publicKey       = '';
        this.respEndpoint.publicKeyValido = true;
        this.respEndpoint.tokenValido     = true;

        if(req.method !== 'GET' && observacion !== 'login') {
            const publicKey = await this.registrarKeyCacheRedis(req, data);

            if(typeof publicKey === 'string') 
                this.respEndpoint.publicKey = publicKey; 
        }

        return res.status(CodigoHttpEnum.Ok).send({
            ...this.respEndpoint
        });
    }

    async fail(
        req: Request,
        res: Response,
        codErrorHttp: number,
        msj: string | any
    ) {
        this.respEndpoint.data            = null;
        this.respEndpoint.publicKey       = '';
        this.respEndpoint.publicKeyValido = false;
        this.respEndpoint.tokenValido     = false;

        if(_.has(msj, "errors")) 
            this.respEndpoint.msj = _.groupBy(msj.errors, 'param');
        else 
            this.respEndpoint.msj = _.isObject(msj) ? (msj as any).message : msj;        

        if(GRABAR_LOG){
            if(codErrorHttp !== CodigoHttpEnum.UnAuthorized ){
                const objEmpresa = {
                    keyAutorizacion: global.usuarioSistema.keyAutorizacion,
                    codEmpresa: global.usuarioSistema.codEmpresa
                };
                    
                const error = {
                    timestamp       : new Date,
                    agent           : req.headers['user-agent'],
                    clienteIp       : req.ip,
                    host            : req.headers.host,
                    method          : req.method,
                    status          : codErrorHttp,
                    url             : req.originalUrl,
                    query           : null,
                    body            : null,
                    strQuery        : JSON.stringify(req.query),
                    strBody         : JSON.stringify(req.body),
                    err             : null,
                    errException    : this.respEndpoint.msj
                };
                    
                await elasticsearch.errorLog(error, objEmpresa);
            }
        }

        return res.status(codErrorHttp).send({
            ...this.respEndpoint
        });
    }

    private async registrarKeyCacheRedis(req: Request, data: any): Promise<string | boolean> {
        const idUsuario = global.usuarioSistema.codUsuario;
        const hashUsuario = global.usuarioSistema.hashUsuario;
        
        const tipo = (global.usuarioSistema && global.usuarioSistema.codEmpresa)
                    ? (global.usuarioSistema.keyAutorizacion + '_' + global.usuarioSistema.codEmpresa)
                    : (global.usuarioSistema.keyAutorizacion + '_' + req.body.codEmpresa);
        
        const objRegistrarKey: PayloadRegistrarKeyCacheInterface = {
            ipUsuario       : req.ip,
            idUsuario,
            hashUsuario,
            tipo,
            ipRedis         : REDIS_IP,
            puertoRedis     : REDIS_PUERTO,
            usuarioRedis    : REDIS_USUARIO,
            contraseniaRedis: REDIS_CONTRASENIA
        };

        const publicKey = await registrarKey(objRegistrarKey);

        return publicKey;
    }
    
}