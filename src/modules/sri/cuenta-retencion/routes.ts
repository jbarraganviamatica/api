import { 
    Router,
    Request,
    Response 
} from 'express';
import SriCuentaRetencionController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getAllCuentaRetencionValidate,insertCuentaRetencionValidate, 
    updateCuentaRetencionValidate, 
    deleteCuentaRetencionValidate,
    getByCodCuentaRetencionValidate,
    autocompleteCuentaRetencionValidate,
    getAutocompleteByTipoRetValidate,
    getAllPtvCuentaRetencionValidate
} from './validations';

const routes                       = Router();
const sriCuentaRetencionController = new SriCuentaRetencionController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllCuentaRetencionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.getAll(req);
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
    '/get-all-ptv/:codEmpresa',
    desencriptacionMdw,
    validate(getAllPtvCuentaRetencionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.getAllPtv(req);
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
    '/:codEmpresa/:codRetencion',
    desencriptacionMdw,
    validate(getByCodCuentaRetencionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.getByCodRetencion(req);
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
    '/get-autocomplete/:codEmpresa/:campoBusqueda',
    desencriptacionMdw,
    validate(autocompleteCuentaRetencionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.getAutocomplete(req);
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
    '/get-autocomplete-by-cod-tipo-retencion',
    validate(getAutocompleteByTipoRetValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.getAutocompleteByTipoRetencion(req);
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
    validate(insertCuentaRetencionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.insert(req);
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
    '/:codEmpresa/:codRetencion',
    desencriptacionMdw,
    validate(updateCuentaRetencionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.update(req);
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
    '/:codEmpresa/:codRetencion',
    desencriptacionMdw,
    validate(deleteCuentaRetencionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await sriCuentaRetencionController.delete(req);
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