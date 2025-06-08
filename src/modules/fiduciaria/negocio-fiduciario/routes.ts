import { 
    Router,
    Request,
    Response 
} from 'express';
import FidNegocioFiduciarioController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getByCodNegocioFiduciarioValidate
 } from './validations';

const routes                       = Router();
const fidNegocioFiduciarioController = new FidNegocioFiduciarioController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/get-by-cod-negocio-empresa/:codNegocioEmpresa',
    desencriptacionMdw,
    validate(getByCodNegocioFiduciarioValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await fidNegocioFiduciarioController.getByCodNegocioEmpresa(req);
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