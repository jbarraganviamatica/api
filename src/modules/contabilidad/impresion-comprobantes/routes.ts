import { 
    Router,
    Request,
    Response
} from "express";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllImpresionComprobanteValidate, getByCodCabImpresionComprobanteValidate } from "./validations";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import ConImpComprobanteController from "./controller";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";

const routes                          = Router();
const conImpComprobanteController = new ConImpComprobanteController();
const respEndpointHelper              = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllImpresionComprobanteValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conImpComprobanteController.getAll(req);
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
    '/:codEmpresa/:codCabTransaccion',
    desencriptacionMdw,
    validate(getByCodCabImpresionComprobanteValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conImpComprobanteController.getByCod(req);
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