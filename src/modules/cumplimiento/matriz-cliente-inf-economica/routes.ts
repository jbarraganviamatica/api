import { 
    Router,
    Request,
    Response 
} from "express";
import CumMatrizClienteInfEconomicaController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getByCodMatrizValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                      = Router();
const cumMatrizClienteInfEconomicaController = new CumMatrizClienteInfEconomicaController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/:codMatriz',
    desencriptacionMdw,
    validate(getByCodMatrizValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizClienteInfEconomicaController.getByCodMatriz(req);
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