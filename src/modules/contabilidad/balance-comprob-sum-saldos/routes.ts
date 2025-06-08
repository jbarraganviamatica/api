import { 
    Router,
    Request,
    Response 
} from "express";
import ConBalanceComprobSumSaldosController from "./controller";
import RespEndpointHelper from '../../../helpers/respEndpointHelper';
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllBalanceComprobSumSaldosValidate } from './validations';

const routes                               = Router();
const conBalanceComprobSumSaldosController = new ConBalanceComprobSumSaldosController();
const respEndpointHelper                   = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllBalanceComprobSumSaldosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conBalanceComprobSumSaldosController.getAllByCondiciones(req);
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