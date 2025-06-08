import { 
    Router,
    Request,
    Response 
} from "express";
import CxpAnulacionDocumentosController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    anularDocumentoValidate,
    getAllAnulacionDocumentosValidate,
    getByCodMovimientoValidate 
} from "./validations";

const routes                     = Router();
const cxpAnulacionDocumentosController = new CxpAnulacionDocumentosController();
const respEndpointHelper         = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAnulacionDocumentosValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnulacionDocumentosController.getAll(req);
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
            const data = await cxpAnulacionDocumentosController.getByCodMovimiento(req);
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
    '/anular/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(anularDocumentoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnulacionDocumentosController.anular(req);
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