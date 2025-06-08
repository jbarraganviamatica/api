import { 
    Router,
    Request,
    Response 
} from "express";
import CxpProvisionMovimientoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getByCodMovimientoValidate } from './validations';

const routes                           = Router();
const cxpProvisionMovimientoController = new CxpProvisionMovimientoController();
const respEndpointHelper               = new RespEndpointHelper();

routes.get(
    '/get-all-doc-proveedor-by-cod-movimiento/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(getByCodMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProvisionMovimientoController.getAllDocProveedorByCodMovimiento(req);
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
    '/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(getByCodMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProvisionMovimientoController.getAllByCodMovimiento(req);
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