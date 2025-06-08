import { 
    Router,
    Request,
    Response 
} from "express";
import ConEstadoCtasOrdenController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllEstCtasOrdenValidate } from './validations';

const routes                       = Router();
const conEstadoCtasOrdenController = new ConEstadoCtasOrdenController();
const respEndpointHelper           = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEstCtasOrdenValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conEstadoCtasOrdenController.getAllByCondiciones(req);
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