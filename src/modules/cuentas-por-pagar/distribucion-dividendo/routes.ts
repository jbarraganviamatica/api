import { 
    Router, 
    Request, 
    Response 
} from "express";
import CxpProvDividendoUtilidadCabController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllDistribucionDividendoValidate,
    getByAnioValidate,
    insertDistribucionDividendoValidate
} from './validations';

const routes                    = Router();
const cxpProvDividendoUtilidadCabController = new CxpProvDividendoUtilidadCabController();
const respEndpointHelper        = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllDistribucionDividendoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProvDividendoUtilidadCabController.getAll(req);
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
    '/:codEmpresa/:anio',
    desencriptacionMdw,
    validate(getByAnioValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProvDividendoUtilidadCabController.getByAnio(req);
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
    '/get-all-distribucion-accionista-by-anio/:codEmpresa/:anio',
    desencriptacionMdw,
    validate(getByAnioValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProvDividendoUtilidadCabController.getAllDistribucionAccionistaByAnio(req);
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
    validate(insertDistribucionDividendoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProvDividendoUtilidadCabController.insert(req);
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