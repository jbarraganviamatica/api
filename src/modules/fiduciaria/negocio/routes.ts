import { 
    Router,
    Request,
    Response 
} from "express";
import FidNegocioController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllNegocioPersonaValidate,
    getByCodNegocioValidate
} from './validations';
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";

const routes                      = Router();
const fidNegocioController = new FidNegocioController();
const respEndpointHelper          = new RespEndpointHelper();

routes.get(
    '/get-all-negocio-persona',
    desencriptacionMdw,
    validate(getAllNegocioPersonaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await fidNegocioController.getAllNegocioPersona(req);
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
    '/:codNegocio',
    desencriptacionMdw,
    validate(getByCodNegocioValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await fidNegocioController.getByCodNegocio(req);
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