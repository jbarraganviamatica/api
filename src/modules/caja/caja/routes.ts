import { 
    Router,
    Request,
    Response 
} from 'express';
import CajBankCajaController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getComboCajBankCajaValidate,
    getAutocompleteCajBankRubroValidate,
    getByCodCajeroValidate,
    getAutocompleteTipoCajaAndTipoUsuarioValidate,
    getByCodCajaValidate,
    getAllCajBankCajaValidate,
    insertCajBankCajaValidate,
    updateCajBankCajaValidate,
    deleteCajBankCajaValidate
 } from './validations';

const routes                       = Router();
const cajBankCajaController = new CajBankCajaController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllCajBankCajaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.getAll(req);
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
    '/:codEmpresa/:codCaja',
    validate(getByCodCajaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.getByCodCaja(req);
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
    '/get-autocomplete-tipo-caja-usuario',
    validate(getAutocompleteTipoCajaAndTipoUsuarioValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.getAutocompleteTipoCajaAndTipoUsuario(req);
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
    "/get-combo-by-cod-empresa-and-tipo-caja/:codEmpresa/:tipoCaja",
    desencriptacionMdw,
    validate(getComboCajBankCajaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.getCombo(req);
            respEndpointHelper.success(
                req, 
                res, 
                data
            );
        } catch (error) {
            respEndpointHelper.fail(req, res, CodigoHttpEnum.BadRequest, error);
        }
    }
 );

 routes.get(
    '/get-autocomplete-rubro/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(getAutocompleteCajBankRubroValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.getAutocompleteRubro(req);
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
    '/get-by-cod-cajero/:codEmpresa/:codCajero',
    desencriptacionMdw,
    validate(getByCodCajeroValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.getByCodCajero(req);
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
    validate(insertCajBankCajaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.insert(req);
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

routes.put(
    '/:codEmpresa/:codCaja',
    desencriptacionMdw,
    validate(updateCajBankCajaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.update(req);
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
    '/:codEmpresa/:codCaja',
    desencriptacionMdw,
    validate(deleteCajBankCajaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankCajaController.delete(req);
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