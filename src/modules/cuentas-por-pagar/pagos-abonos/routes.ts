import { 
    Router,
    Request,
    Response 
} from "express";
import CxpPagosAbonosController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    getAllPagosAbonosValidate,
    insertPagosAbonosValidate
 } from "./validations";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";

const routes                     = Router();
const cxpPagosAbonosController = new CxpPagosAbonosController();
const respEndpointHelper         = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllPagosAbonosValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpPagosAbonosController.getAll(req);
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
    '/get-all-aprobados',
    validate(getAllPagosAbonosValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpPagosAbonosController.getAllAprobados(req);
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
    validate(insertPagosAbonosValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpPagosAbonosController.insert(req);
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