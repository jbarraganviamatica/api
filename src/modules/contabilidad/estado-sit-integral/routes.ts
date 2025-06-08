import { 
    Router, 
    Request, 
    Response 
} from "express";
import ConEstadoSitIntegralController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllEstSitIntegralValidate } from './validations';

const routes                         = Router();
const conEstadoSitIntegralController = new ConEstadoSitIntegralController();
const respEndpointHelper             = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEstSitIntegralValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conEstadoSitIntegralController.getAllByCondiciones(req);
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