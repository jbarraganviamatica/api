import { 
    Request, 
    Response, 
    NextFunction 
} from 'express';
import RespEndpointHelper from '../helpers/respEndpointHelper';
import { PayloadObtenerKeyCacheInterface } from '../interfaces/configuracion/redis.interface';
import { 
    REDIS_IP, 
    REDIS_PUERTO, 
    REDIS_USUARIO, 
    REDIS_CONTRASENIA,
    DESENCRIPTAR
} from "../globals/configuracion/environment";
import { desencriptarDatos, obtenerKeyCache } from '@viamatica/mv3-lib-seg-accesos-sistema';
import { NO_ENCONTRADA_KEY_REDIS } from '../globals/seguridad/mensajes';
import _ from 'lodash';
import { CodigoHttpEnum } from '../enum/codigosHttpEnum';

export const desencriptacionMdw = async(
    req: Request,
    resp: Response,
    next: NextFunction
): Promise<any> => {
    const respEndpointHelper = new RespEndpointHelper();

    try {
        const objObtenerKey: PayloadObtenerKeyCacheInterface = {
            ipUsuario       : req.ip,
            idUsuario       : global.usuarioSistema.codUsuario,
            hashUsuario     : global.usuarioSistema.hashUsuario,
            tipo            : global.usuarioSistema.keyAutorizacion + '_' + global.usuarioSistema.codEmpresa,
            ipRedis         : REDIS_IP,
            puertoRedis     : REDIS_PUERTO,
            usuarioRedis    : REDIS_USUARIO,
            contraseniaRedis: REDIS_CONTRASENIA
        };

        const dataKey: any = await obtenerKeyCache(objObtenerKey);

        if(!dataKey) 
            throw new Error(NO_ENCONTRADA_KEY_REDIS);
        
        if(DESENCRIPTAR) {
            if(_.size(req.params) > 0) {
                let params = {};
                params     = desencriptarDatos(req.params, dataKey.private);
                req.params = params;
            } else {
                if(_.size(req.body) > 0) {
                    req.body = desencriptarDatos(req.body, dataKey.private);
                }
            }
        }

        next();
    } catch (error) {
        respEndpointHelper.fail(
            req, 
            resp, 
            CodigoHttpEnum.UnAuthorized, 
            error
        );
    }
}