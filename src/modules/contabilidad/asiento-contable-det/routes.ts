import { 
    Router,
    Request,
    Response 
} from "express";
import ConAsientoContableDetController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { getAllAsientosContablesDetValidate } from "./validations";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                          = Router();
const conAsientoContableDetController = new ConAsientoContableDetController();
const respEndpointHelper              = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAsientosContablesDetValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoContableDetController.getAll(req);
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