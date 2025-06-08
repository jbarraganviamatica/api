import { 
    Request, 
    Response, 
    NextFunction 
} from 'express';
import RespEndpointHelper from '../helpers/respEndpointHelper';
import { conexionOrm } from '../connections/conexionOrm';
import { 
    REDIS_IP, 
    REDIS_PUERTO, 
    REDIS_USUARIO, 
    REDIS_CONTRASENIA
} from '../globals/configuracion/environment';
import { CodigoHttpEnum } from '../enum/codigosHttpEnum';
import { PayloadObtenerKeyConexionInterface } from '../interfaces/configuracion/redis.interface';
import { obtenerKeyConexion } from '@viamatica/mv3-lib-seg-accesos-sistema';
import { NO_ENCONTRADA_CONEXION_REDIS } from '../globals/seguridad/mensajes';

export const conexionMdw = async(
    req: Request, 
    resp: Response, 
    next: NextFunction
): Promise<any> => {
    const respEndpointHelper = new RespEndpointHelper();

    try {
        const objObtenerKeyConexion: PayloadObtenerKeyConexionInterface = {
            ipUsuario       : req.ip,
            idUsuario       : global.usuarioSistema.codUsuario,
            hashUsuario     : global.usuarioSistema.hashUsuario,
            tipo            : global.usuarioSistema.keyAutorizacion,
            observacionTipo : '',
            ipRedis         : REDIS_IP,
            puertoRedis     : REDIS_PUERTO,
            usuarioRedis    : REDIS_USUARIO,
            contraseniaRedis: REDIS_CONTRASENIA
        };

        const dataConexion: any = await obtenerKeyConexion(objObtenerKeyConexion);

        if(!dataConexion)
            throw new Error(NO_ENCONTRADA_CONEXION_REDIS);
              
        req.conn = await conexionOrm(
            dataConexion.cnxIp,
            dataConexion.cnxPuerto,
            dataConexion.cnxNombreBD,
            dataConexion.cnxUsuario,
            dataConexion.cnxClave,
            dataConexion.cnxTipoBD
        );
         
        next();
    } catch (error) {
        respEndpointHelper.fail(
            req, 
            resp, 
            CodigoHttpEnum.UnAuthorized, 
            error
        );
    }
};