import { 
    Router,
    Request,
    Response 
} from "express";
import ConAnalisisHorizontalController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllAnalisisHorizontalValidate } from './validations';

const routes                          = Router();
const conAnalisisHorizontalController = new ConAnalisisHorizontalController();
const respEndpointHelper              = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAnalisisHorizontalValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAnalisisHorizontalController.getAllByCondiciones(req);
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