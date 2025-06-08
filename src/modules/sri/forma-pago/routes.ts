import { 
    Router,
    Request,
    Response 
} from 'express';
import SriFormaPagoController from './controller';
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getComboFormaPagoByCodEmpresaValidate } from './validations';

const routes                 = Router();
const sriFormaPagoController = new SriFormaPagoController();
const respEndpointHelper     = new RespEndpointHelper();

routes.get(
    '/get-combo-by-cod-empresa/:codEmpresa',
    desencriptacionMdw,
    validate(getComboFormaPagoByCodEmpresaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriFormaPagoController.getCombo(req);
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