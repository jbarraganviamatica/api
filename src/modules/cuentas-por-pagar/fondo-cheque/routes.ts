import { 
    Router,
    Request,
    Response 
} from "express";
import CxpFondoChequeController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getByReferenciaValidate } from "./validations";

const routes                   = Router();
const cxpFondoChequeController = new CxpFondoChequeController();
const respEndpointHelper       = new RespEndpointHelper();

routes.get(
    '/:codEmpresa/:referencia',
    desencriptacionMdw,
    validate(getByReferenciaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpFondoChequeController.getAllByReferencia(req);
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