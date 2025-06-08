import { 
    Router,
    Request,
    Response 
} from 'express';
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import { getAllAuxiliarProveedoresValidate } from './validations';
import CxpAuxiliarProveedoresController from './controller';

const routes                             = Router();
const cxpAuxiliarProveedoresController   = new CxpAuxiliarProveedoresController();
const respEndpointHelper                 = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAuxiliarProveedoresValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAuxiliarProveedoresController.getAllAuxiliarProveedor(req);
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