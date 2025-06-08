import { 
    Router, 
    Request, 
    Response 
} from "express";
import CxpDocProveedorController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllDocProveedorValidate, 
    getAllSaldoDocProveedorValidate, 
    insertDocProveedorValidate,
    getByCodMovimientoValidate,
    updateDocProveedorValidate,
    anularDocProveedorValidate
} from './validations';

const routes                    = Router();
const cxpDocProveedorController = new CxpDocProveedorController();
const respEndpointHelper        = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllDocProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpDocProveedorController.getAll(req);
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
    '/get-all-saldo',
    validate(getAllSaldoDocProveedorValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpDocProveedorController.getAllSaldo(req);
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
    '/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(getByCodMovimientoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpDocProveedorController.getByCodMovimiento(req);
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
    validate(insertDocProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpDocProveedorController.insert(req);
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
    '/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(updateDocProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpDocProveedorController.update(req);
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
    '/anular/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(anularDocProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpDocProveedorController.anular(req);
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