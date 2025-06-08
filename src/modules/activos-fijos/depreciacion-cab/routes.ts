import { 
    Router,
    Request,
    Response 
} from 'express';
import AfiDepreciacionCabController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { 
    getAllDepreciacionCabValidate,
    anularDepreciacionValidate
 } from './validations';

const routes                       = Router();
const afiDepreciacionCabController = new AfiDepreciacionCabController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllDepreciacionCabValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiDepreciacionCabController.getAll(req);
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
    '/anular/:codEmpresa/:codCabDepreciacion',
    validate(anularDepreciacionValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await afiDepreciacionCabController.anular(req);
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