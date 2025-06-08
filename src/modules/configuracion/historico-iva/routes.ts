import { 
    Router,
    Request,
    Response 
} from "express";
import ConfHistoricoIvaController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllByCodImpuestoValidate } from "./validations";

const routes                      = Router();
const confHistoricoIvaController = new ConfHistoricoIvaController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/get-all-by-cod-impuesto/:codImpuesto',
    desencriptacionMdw,
    validate(getAllByCodImpuestoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confHistoricoIvaController.getAllByCodImpuesto(req);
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