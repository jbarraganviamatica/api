import { 
    Router,
    Request,
    Response 
} from "express";
import BanReimpresionChequeController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    getAllReimpresionChequesByCodMovBancosValidate, 
    getAllReimpresionChequesValidate, 
    getAllReimpresionChequesXlsByCodMovBancosValidate 
} from "./validations";

const routes                         = Router();
const banReimpresionChequeController = new BanReimpresionChequeController();
const respEndpointHelper             = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllReimpresionChequesValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banReimpresionChequeController.getAll(req);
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

routes.get(
    '/reporte-cheque-pdf',
    validate(getAllReimpresionChequesByCodMovBancosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banReimpresionChequeController.reporteChequePdf(req);
            data.pipe(res);
            data.end();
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

routes.get(
    '/reporte-cheque-xls',
    validate(getAllReimpresionChequesXlsByCodMovBancosValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banReimpresionChequeController.reporteChequeXls(req, res);
            data();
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