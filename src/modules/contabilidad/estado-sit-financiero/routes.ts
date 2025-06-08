import { 
    Router,
    Request,
    Response
} from "express";
import ConEstadoSitFinancieroController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllEstSitFinancieroValidate } from './validations';

const routes                           = Router();
const conEstadoSitFinancieroController = new ConEstadoSitFinancieroController();
const respEndpointHelper               = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEstSitFinancieroValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conEstadoSitFinancieroController.getAllByCondiciones(req);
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