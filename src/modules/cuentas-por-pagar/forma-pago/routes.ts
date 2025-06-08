import { 
    Router,
    Request,
    Response 
} from 'express';
import CxpFormaPagoController from './controller';
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getComboFormaPagoValidate } from './validations';

const routes                 = Router();
const cxpFormaPagoController = new CxpFormaPagoController();
const respEndpointHelper     = new RespEndpointHelper();

routes.get(
    '/get-combo-by-cod-empresa-and-cod-modulo/:codEmpresa/:codModulo',
    desencriptacionMdw,
    validate(getComboFormaPagoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpFormaPagoController.getCombo(req);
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