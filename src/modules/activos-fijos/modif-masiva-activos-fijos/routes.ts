import { 
    Router,
    Request,
    Response 
} from 'express';
import AfiModifMasivaActivosFijosController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getAllActivoFijoModificacionMasivaValidate,
    updateMasivoActivoFijoValidate,
    updateResponsableActivoFijoValidate
 } from './validations';

const routes                       = Router();
const afiModifMasivaActivosFijosController = new AfiModifMasivaActivosFijosController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllActivoFijoModificacionMasivaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModifMasivaActivosFijosController.getAll(req);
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
    '/update-masivo',
    desencriptacionMdw,
    validate(updateMasivoActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModifMasivaActivosFijosController.updateMasivo(req);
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
    '/update-responsable-masivo',
    desencriptacionMdw,
    validate(updateResponsableActivoFijoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiModifMasivaActivosFijosController.updateResponsableMasivo(req);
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