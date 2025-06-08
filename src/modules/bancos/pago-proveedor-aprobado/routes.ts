import { 
    Router,
    Request,
    Response 
} from "express";
import BanPagoProveedorAprobadoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { denegarPagoProveedorAprobadoValidate, getAllPagoProveedorAprobadoValidate } from "./validations";

const routes                             = Router();
const banPagoProveedorAprobadoController = new BanPagoProveedorAprobadoController();
const respEndpointHelper                 = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllPagoProveedorAprobadoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banPagoProveedorAprobadoController.getAll(req);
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
    validate(denegarPagoProveedorAprobadoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banPagoProveedorAprobadoController.denegar(req);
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