import { 
    Router,
    Request,
    Response 
} from "express";
import ConfRetencionDividendosDetController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllByCodRetencionDividendosDetValidate } from "./validations";

const routes                               = Router();
const confRetencionDividendosDetController = new ConfRetencionDividendosDetController();
const respEndpointHelper                   = new RespEndpointHelper();

routes.get(
    '/get-all-by-cod-retencion-dividendo/:codEmpresa/:codFraccionRetDividendo',
    validate(getAllByCodRetencionDividendosDetValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confRetencionDividendosDetController.getAllByCodFraccionRetDividendo(req);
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