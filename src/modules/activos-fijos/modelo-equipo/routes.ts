import { 
    Router,
    Request,
    Response 
} from 'express';
import AfiModeloEquipoController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getAllModeloEquipoValidate,
    insertModeloEquipoValidate,
    updateModeloEquipoValidate,
    deleteModeloEquipoValidate,
    getByCodModeloEquipoValidate
 } from './validations';

const routes                       = Router();
const afiModeloEquipoController = new AfiModeloEquipoController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllModeloEquipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModeloEquipoController.getAll(req);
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
    '/:codEmpresa/:codModeloEquipo',
    desencriptacionMdw,
    validate(getByCodModeloEquipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModeloEquipoController.getByCodModeloEquipo(req);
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
    validate(insertModeloEquipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModeloEquipoController.insert(req);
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
    '/:codEmpresa/:codModeloEquipo',
    desencriptacionMdw,
    validate(updateModeloEquipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModeloEquipoController.update(req);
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
    '/:codEmpresa/:codModeloEquipo',
    desencriptacionMdw,
    validate(deleteModeloEquipoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModeloEquipoController.delete(req);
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