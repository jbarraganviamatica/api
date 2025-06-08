import { elasticsearch } from "@viamatica/mv3-lib-logs";
import { NextFunction, Response } from "express";
import { CodigoHttpEnum } from "../enum/codigosHttpEnum";
import { GRABAR_LOG } from "../globals/configuracion/environment";
import RespEndpointHelper from "../helpers/respEndpointHelper";

export const accessElasticMdw = async (req: any, resp: Response, next: NextFunction) => {
    const respEndpointHelper = new RespEndpointHelper();

    try{
        if(GRABAR_LOG){
            const objEmpresa = {
                keyAutorizacion: global.usuarioSistema.keyAutorizacion,
                codEmpresa: global.usuarioSistema.codEmpresa
            };

            const access = {
                timestamp   : new Date,
                agent       : req.headers['user-agent'],
                clienteIp   : req.ip,
                host        : req.headers.host,
                method      : req.method,
                status      : resp.statusCode,
                url         : req.originalUrl,
                query       : null,
                body        : null,
                strQuery    : JSON.stringify(req.query),
                strBody     : JSON.stringify(req.body)
            };

            await elasticsearch.accessLog(access, objEmpresa);
        }
        next();

    }catch (error){        
        respEndpointHelper.fail(
            req, 
            resp, 
            CodigoHttpEnum.BadRequest, 
            error
        );
    }
};