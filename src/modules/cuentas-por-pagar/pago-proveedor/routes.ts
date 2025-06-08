import { 
    Router,
    Request,
    Response 
} from "express";
import CxpPagoProveedorController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllCxpPagoProveedorValidate, insertPagoProveedorValidate } from "./validations";

const routes                     = Router();
const cxpPagoProveedorController = new CxpPagoProveedorController();
const respEndpointHelper         = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllCxpPagoProveedorValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpPagoProveedorController.getAll(req);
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
    validate(insertPagoProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpPagoProveedorController.insert(req);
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