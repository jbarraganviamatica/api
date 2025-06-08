import { 
    Router,
    Request,
    Response 
} from "express";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllAlertaRangoValidate,
    getByCodAlertaRangoValidate,
    insertAlertaRangoValidate,
    updateAlertaRangoValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import CumAlertaController from "./controller";

const routes              = Router();
const cumAlertaController = new CumAlertaController();
const respEndpointHelper  = new RespEndpointHelper();

routes.get( 
    '/',
    desencriptacionMdw,
    validate(getAllAlertaRangoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumAlertaController.getAll(req);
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
    '/:codAlertaRango',
    desencriptacionMdw,
    validate(getByCodAlertaRangoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumAlertaController.getByCodAlerta(req);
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
    validate(insertAlertaRangoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumAlertaController.insert(req);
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
    '/:codAlertaRango',
    desencriptacionMdw,
    validate(updateAlertaRangoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumAlertaController.update(req);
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
    '/:codAlertaRango',
    desencriptacionMdw,
    validate(getByCodAlertaRangoValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumAlertaController.delete(req);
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