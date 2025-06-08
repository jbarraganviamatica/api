import { 
    Router,
    Request,
    Response 
} from "express";
import CumMatrizEmpleadoHistoricoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllMatrizEmpleadoHistoricoValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                      = Router();
const cumMatrizEmpleadoHistoricoController = new CumMatrizEmpleadoHistoricoController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllMatrizEmpleadoHistoricoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizEmpleadoHistoricoController.getAll(req);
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