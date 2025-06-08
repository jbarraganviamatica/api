import { 
    Router,
    Request,
    Response 
} from 'express';
import CxpAnticipoController from './controller';
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    anularAnticipoValidate, 
    getAllAnticipoReporteValidate, 
    getAllAnticipoValidate, 
    getAutocompleteAnticipoValidate, 
    getByCodAnticipoValidate, 
    insertAnticipoValidate 
} from './validations';

const routes                 = Router();
const cxpAnticipoController = new CxpAnticipoController();
const respEndpointHelper     = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllAnticipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnticipoController.getAll(req);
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
    '/get-all-reporte',
    desencriptacionMdw,
    validate(getAllAnticipoReporteValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnticipoController.getAllReporte(req);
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
    '/:codEmpresa/:codAnticipo',
    desencriptacionMdw,
    validate(getByCodAnticipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnticipoController.getByCodAnticipo(req);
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
    '/get-autocomplete-anticipo',
    desencriptacionMdw,
    validate(getAutocompleteAnticipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnticipoController.getAutocompleteAnticipo(req);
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
    validate(insertAnticipoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnticipoController.insert(req);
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
    '/anular/:codEmpresa/:codAnticipo',
    desencriptacionMdw,
    validate(anularAnticipoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnticipoController.anular(req);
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