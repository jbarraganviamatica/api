import { 
    Router,
    Request,
    Response 
} from "express";
import CajBankPagoProvSolicPagoAprobController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    getAllPagoProvSolicAprobValidate
} from "./validations";

const routes                     = Router();
const cajBankPagoProvSolicPagoAprobController = new CajBankPagoProvSolicPagoAprobController();
const respEndpointHelper         = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllPagoProvSolicAprobValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankPagoProvSolicPagoAprobController.getAll(req);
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