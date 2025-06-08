import { 
    Request, 
    Response, 
    NextFunction 
} from 'express';
import RespEndpointHelper from '../helpers/respEndpointHelper';
import { TOKEN_INVALIDO, TOKEN_NULL } from '../globals/seguridad/mensajes';
import { CodigoHttpEnum } from '../enum/codigosHttpEnum';
import { JWT_PUBLIC_KEY } from '../globals/configuracion/environment';
import _ from 'lodash';
import { verificarToken } from '@viamatica/mv3-lib-seg-accesos-sistema';

export const tokenMdw = async(
    req: Request, 
    resp: Response, 
    next: NextFunction
): Promise<any> => {
    const respEndpointHelper = new RespEndpointHelper();
    
    try {
        let token       = req.header('Authorization');
        const codModulo = req.header('codModulo');
        const codOpcion = req.header('codOpcion');
        
        if(!token) 
            throw new Error(TOKEN_INVALIDO);
        
        token = token.split(' ')[1];
        
        if(token === 'undefined' || _.isEmpty(token)) 
            throw new Error(TOKEN_NULL);
        
        const verificado = verificarToken(token, JWT_PUBLIC_KEY);

        if(!verificado) 
            throw new Error(TOKEN_INVALIDO);
        
        global.token          = token;
        global.usuarioSistema = { ...verificado };
        global.codModulo      = codModulo;
        global.codOpcion      = codOpcion;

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