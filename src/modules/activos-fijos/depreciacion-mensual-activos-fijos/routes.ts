import { 
    Router,
    Request,
    Response 
} from 'express';
import AfiDepreciacionMensualActivosFijosController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getAllDepreciacionMensualActivosFijosValidate,
    depreciacionMensualActivoFijoValidate,
    getDepreciacionMensualActivoFijoValidate
 } from './validations';

const routes                       = Router();
const afiDepreciacionMensualActivosFijosController = new AfiDepreciacionMensualActivosFijosController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllDepreciacionMensualActivosFijosValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiDepreciacionMensualActivosFijosController.getAll(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

routes.get(
    '/get-calculo-depreciacion-mensual',
    desencriptacionMdw,
    validate(getDepreciacionMensualActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiDepreciacionMensualActivosFijosController.getDepreciacion(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

routes.post(
    '/',
    desencriptacionMdw,
    validate(depreciacionMensualActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiDepreciacionMensualActivosFijosController.insert(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req, 
                res, 
                CodigoHttpEnum.BadRequest, 
                error
            ); 
        }
    }
);

export default routes;