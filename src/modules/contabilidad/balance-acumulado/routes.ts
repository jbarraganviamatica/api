import { 
    Router, 
    Request, 
    Response 
} from "express";
import ConBalanceAcumuladoController from "./controller";
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { getAllBalanceAcumuladoValidate } from './validations';

const routes                        = Router();
const conBalanceAcumuladoController = new ConBalanceAcumuladoController();
const respEndpointHelper            = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllBalanceAcumuladoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conBalanceAcumuladoController.getAllByCondiciones(req);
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