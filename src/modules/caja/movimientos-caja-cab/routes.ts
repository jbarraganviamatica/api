import { 
    Router,
    Request,
    Response 
} from 'express';
import CajBankMovimientoCajaCabController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getAutocompleteValesPorLiquidarValidate, 
    hardDeleteMovimientoCajaValidate, 
    insertMovimientoCajaCobroAbonoValidate, 
    insertMovimientoCajaDepositoValidate
} from './validations';

const routes                       = Router();
const cajBankMovimientoCajaCabController = new CajBankMovimientoCajaCabController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/get-autocomplete-vales-por-liquidar',
    desencriptacionMdw,
    validate(getAutocompleteValesPorLiquidarValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankMovimientoCajaCabController.getAutocompleteValesPorLiquidar(req);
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
    '/cobro-abono-cliente',
    desencriptacionMdw,
    validate(insertMovimientoCajaCobroAbonoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankMovimientoCajaCabController.insertCobroAbono(req);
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
    '/deposito',
    desencriptacionMdw,
    validate(insertMovimientoCajaDepositoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankMovimientoCajaCabController.insertDeposito(req);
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

routes.delete(
    '/hard-delete',
    desencriptacionMdw,
    validate(hardDeleteMovimientoCajaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankMovimientoCajaCabController.hardDelete(req);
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