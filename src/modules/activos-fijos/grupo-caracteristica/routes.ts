import { 
    Router,
    Request,
    Response 
} from 'express';
import AfiGrupoCaracteristicaController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getAllGrupoCaracteristicaValidate
 } from './validations';

const routes                       = Router();
const afiGrupoCaracteristicaController = new AfiGrupoCaracteristicaController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllGrupoCaracteristicaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiGrupoCaracteristicaController.getAll(req);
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