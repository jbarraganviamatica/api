import { 
    Router,
    Request,
    Response 
} from "express";
import CumMatrizClienteController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllMatrizClienteValidate,
    getByCodMatrizValidate,
    insertMatrizClienteValidate,
    updateMatrizClienteValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                      = Router();
const cumMatrizClienteController = new CumMatrizClienteController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/',
    desencriptacionMdw,
    validate(getAllMatrizClienteValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizClienteController.getAll(req);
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
    '/:codMatriz',
    desencriptacionMdw,
    validate(getByCodMatrizValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizClienteController.getByCodMatriz(req);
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
    validate(insertMatrizClienteValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizClienteController.insert(req);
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
    '/:codMatriz',
    desencriptacionMdw,
    validate(updateMatrizClienteValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cumMatrizClienteController.update(req);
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