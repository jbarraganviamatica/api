import { 
    Router,
    Request,
    Response 
} from "express";
import CumMatrizProveedorControlesController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllByCodMatrizValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                      = Router();
const cumMatrizProveedorControlesController = new CumMatrizProveedorControlesController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/get-all-by-cod-matriz/:codMatriz',
    desencriptacionMdw,
    validate(getAllByCodMatrizValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizProveedorControlesController.getAllByCodMatriz(req);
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