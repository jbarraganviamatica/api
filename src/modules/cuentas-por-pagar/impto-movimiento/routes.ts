import { 
    Router,
    Request,
    Response 
} from "express";
import CxpImptoMovimientoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    insertImptoMovimientoValidate, 
    hardDeleteImptoMovimientoValidate, 
    getByCodMovimientoValidate 
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                       = Router();
const cxpImptoMovimientoController = new CxpImptoMovimientoController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/get-all-doc-proveedor-by-cod-movimiento/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(getByCodMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpImptoMovimientoController.getAllDocProveedorByCodMovimiento(req);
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
    validate(insertImptoMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpImptoMovimientoController.insert(req);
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
    '/hard-delete',
    desencriptacionMdw,
    validate(hardDeleteImptoMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpImptoMovimientoController.hardDelete(req);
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