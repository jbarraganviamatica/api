import { 
    Router,
    Request,
    Response 
} from 'express';
import SriTipoComprobanteController from './controller';
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getComboTipoComprobanteByCodEmpresaValidate } from './validations';

const routes                       = Router();
const sriTipoComprobanteController = new SriTipoComprobanteController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/get-combo-by-cod-empresa/:codEmpresa',
    desencriptacionMdw,
    validate(getComboTipoComprobanteByCodEmpresaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriTipoComprobanteController.getCombo(req);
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