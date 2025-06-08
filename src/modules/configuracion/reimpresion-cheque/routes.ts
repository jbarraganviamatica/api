import { 
    Router,
    Request,
    Response 
} from "express";
import ConfReimpresionChequeController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { 
    deleteConfReimpresionChequeValidate, 
    getAllConfReimpresionChequeValidate, 
    getByCodConfigReimpresionChequeValidate, 
    insertConfReimpresionChequeValidate, 
    updateConfReimpresionChequeValidate 
} from "./validations";

const routes                          = Router();
const confReimpresionChequeController = new ConfReimpresionChequeController();
const respEndpointHelper              = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllConfReimpresionChequeValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confReimpresionChequeController.getAll(req);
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
    '/:codEmpresa/:codConfigReporte',
    desencriptacionMdw,
    validate(getByCodConfigReimpresionChequeValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confReimpresionChequeController.getByCodConfigReporte(req);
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
    validate(insertConfReimpresionChequeValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confReimpresionChequeController.insert(req);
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
    '/:codEmpresa/:codConfigReporte',
    desencriptacionMdw,
    validate(updateConfReimpresionChequeValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confReimpresionChequeController.update(req);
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

routes.delete(
    '/:codEmpresa/:codConfigReporte',
    desencriptacionMdw,
    validate(deleteConfReimpresionChequeValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await confReimpresionChequeController.delete(req);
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