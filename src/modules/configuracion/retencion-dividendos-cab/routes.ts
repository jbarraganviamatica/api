import { 
    Router,
    Request,
    Response 
} from "express";
import ConfRetencionDividendosCabController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    getAllRetencionDividendosValidate,
    insertRetencionDividendosValidate,
    updateRetencionDividendosValidate 
} from "./validations";

const routes                               = Router();
const confRetencionDividendosCabController = new ConfRetencionDividendosCabController();
const respEndpointHelper                   = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllRetencionDividendosValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confRetencionDividendosCabController.getAll(req);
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

routes.post(
    '/',
    desencriptacionMdw,
    validate(insertRetencionDividendosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confRetencionDividendosCabController.insert(req);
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

routes.put(
    '/:codEmpresa/:codFraccionRetDividendo',
    desencriptacionMdw,
    validate(updateRetencionDividendosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confRetencionDividendosCabController.update(req);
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