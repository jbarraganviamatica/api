import { 
    Router,
    Request,
    Response 
} from "express";
import ConEstadoCtasContablesController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllEstadoCtasContablesValidate } from './validations';

const routes                           = Router();
const conEstadoCtasContablesController = new ConEstadoCtasContablesController();
const respEndpointHelper               = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEstadoCtasContablesValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conEstadoCtasContablesController.getAllByCondiciones(req);
            respEndpointHelper.success(
                req,
                res,
                data
            );
        } catch (error) {
            respEndpointHelper.fail(
                req,
                res,
                CodigoHttpEnum.BadGateway,
                error
            );
        }
    }
);

export default routes;