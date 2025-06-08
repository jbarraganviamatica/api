import { 
    Router,
    Request,
    Response 
} from "express";
import CxpCuotaMovimientoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllByCuotaMovimientoValidate,
    insertCuotaMovimientoValidate, 
    updateCuotaMovimientoValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                       = Router();
const cxpCuotaMovimientoController = new CxpCuotaMovimientoController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    "/get-all-by-cod-movimiento/:codEmpresa/:codMovimiento",
    desencriptacionMdw,
    validate(getAllByCuotaMovimientoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpCuotaMovimientoController.getAllByCodCodMovimiento(req);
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

routes.post(
    '/',
    desencriptacionMdw,
    validate(insertCuotaMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpCuotaMovimientoController.insert(req);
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
    '/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(updateCuotaMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpCuotaMovimientoController.update(req);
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