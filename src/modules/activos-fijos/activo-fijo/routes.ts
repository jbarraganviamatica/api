import { 
    Router,
    Request,
    Response 
} from 'express';
import AfiActivoFijoController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getAllActivoFijoValidate,
    darDebajaActivoFijoValidate,
    updateActivoFijoValidate,
    insertActivoFijoValidate,
    getByCodActivoFijoValidate,
    deleteInactivosActivoFijoValidate,
 } from './validations';

const routes                       = Router();
const afiActivoFijoController = new AfiActivoFijoController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/get-all-by-est-activo',
    desencriptacionMdw,
    validate(getAllActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiActivoFijoController.getAllByEstActivoFijo(req);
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
    '/dar-de-baja/:codEmpresa/:codConceptosDebaja',
    desencriptacionMdw,
    validate(darDebajaActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiActivoFijoController.darDeBaja(req);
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
    '/:codEmpresa/:codActivoFijo',
    desencriptacionMdw,
    validate(getByCodActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiActivoFijoController.getByCodActivoFijo(req);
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
    validate(insertActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiActivoFijoController.insert(req);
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
    '/:codEmpresa/:codActivoFijo',
    desencriptacionMdw,
    validate(updateActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiActivoFijoController.update(req);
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
    '/delete-inactivos',
    desencriptacionMdw,
    validate(deleteInactivosActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiActivoFijoController.deleteInactivos(req);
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