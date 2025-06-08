import { 
    Router,
    Request,
    Response 
} from "express";
import CxpAprobSolicPagoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    getAllAprobSolicPagoValidate,
    aprobarAprobSolicPagoValidate
 } from "./validations";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";

const routes                     = Router();
const cxpAprobSolicPagoController = new CxpAprobSolicPagoController();
const respEndpointHelper         = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAprobSolicPagoValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAprobSolicPagoController.getAll(req);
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
    '/aprobar',
    desencriptacionMdw,
    validate(aprobarAprobSolicPagoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAprobSolicPagoController.aprobar(req);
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