import { 
    Router,
    Request,
    Response 
} from 'express';
import CajBankTarjetaCreditoController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getAutocompleteTarjetaCreditoValidate, getByBinTarjetaCreditoValidate
 } from './validations';

const routes                       = Router();
const cajBankTarjetaCreditoController = new CajBankTarjetaCreditoController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/get-autocomplete/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(getAutocompleteTarjetaCreditoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTarjetaCreditoController.getAutocomplete(req);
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
    '/get-bin-tarjeta',
    desencriptacionMdw,
    validate(getByBinTarjetaCreditoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTarjetaCreditoController.getBinTarjeta(req);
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