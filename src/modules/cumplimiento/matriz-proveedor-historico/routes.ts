import { 
    Router,
    Request,
    Response 
} from "express";
import CumMatrizProveedorHistoricoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllMatrizProveedorHistoricoValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                      = Router();
const cumMatrizProveedorHistoricoController = new CumMatrizProveedorHistoricoController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllMatrizProveedorHistoricoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizProveedorHistoricoController.getAll(req);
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