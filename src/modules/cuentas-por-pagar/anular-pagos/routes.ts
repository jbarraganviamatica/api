import { 
    Router, 
    Request, 
    Response 
} from "express";
import CxpAnularPagosController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllAnulacionPagosValidate,
    anularPagoValidate,
    getAllPagosAnuladosValidate
} from './validations';

const routes                    = Router();
const cxpAnularPagosController = new CxpAnularPagosController();
const respEndpointHelper        = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAnulacionPagosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnularPagosController.getAll(req);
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
    '/get-all-pagos-anulados',
    validate(getAllPagosAnuladosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnularPagosController.getAllPagosAnulados(req);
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
    '/anular',
    desencriptacionMdw,
    validate(anularPagoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpAnularPagosController.anular(req);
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