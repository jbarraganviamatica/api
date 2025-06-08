import { 
    Router,
    Request,
    Response 
} from 'express';
import AfiCaracteristicaDatoController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getAllByCodActivoFijoCaracteristicaDatoValidate,
    getAllCaracteristicaDatoValidate
 } from './validations';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';

const routes                       = Router();
const afiCaracteristicaDatoController = new AfiCaracteristicaDatoController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllCaracteristicaDatoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiCaracteristicaDatoController.getAll(req);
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
    '/get-all-by-cod-activo-fijo/:codEmpresa/:codActivoFijo',
    desencriptacionMdw,
    validate(getAllByCodActivoFijoCaracteristicaDatoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiCaracteristicaDatoController.getAllByCodActivoFijo(req);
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