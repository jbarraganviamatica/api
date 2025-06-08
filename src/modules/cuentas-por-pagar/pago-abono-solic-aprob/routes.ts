import { 
    Router,
    Request,
    Response 
} from "express";
import CxpPagoAbonoSolicAprobController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    getAllPagoAbonoSolicAprobValidate,
    denegarPagoAbonoSolicAprobValidate
 } from "./validations";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";

const routes                     = Router();
const cxpPagoAbonoSolicAprobController = new CxpPagoAbonoSolicAprobController();
const respEndpointHelper         = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllPagoAbonoSolicAprobValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpPagoAbonoSolicAprobController.getAll(req);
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
    '/denegar',
    desencriptacionMdw,
    validate(denegarPagoAbonoSolicAprobValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpPagoAbonoSolicAprobController.denegar(req);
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