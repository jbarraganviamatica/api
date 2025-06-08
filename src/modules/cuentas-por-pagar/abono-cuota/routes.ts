import { 
    Router,
    Request,
    Response 
} from 'express';
import CxpAbonoCuotaController from './controller'; 
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { desencriptacionMdw } from '../../../middlewares/desencriptacionMdw';
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import { validate } from 'express-validation';
import {
    getBySecMovPagoValidate
 } from './validations';

const routes                       = Router();
const cxpAbonoCuotaController = new CxpAbonoCuotaController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    "/get-by-sec-mov-pago/:codEmpresa/:secMovPago",
    desencriptacionMdw,
    validate(getBySecMovPagoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAbonoCuotaController.getBySecMovPago(req);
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

export default routes;