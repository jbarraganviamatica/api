import { 
    Router, 
    Request, 
    Response 
} from "express";
import CxpEliminarFacturaController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllEliminarFacturaValidate,
    getByCodMovimientoValidate,
    eliminarFacturaValidate
} from './validations';

const routes                    = Router();
const cxpEliminarFacturaController = new CxpEliminarFacturaController();
const respEndpointHelper        = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEliminarFacturaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpEliminarFacturaController.getAll(req);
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
            const data = await cxpEliminarFacturaController.getByCodMovimiento(req);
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
    '/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(eliminarFacturaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpEliminarFacturaController.eliminar(req);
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