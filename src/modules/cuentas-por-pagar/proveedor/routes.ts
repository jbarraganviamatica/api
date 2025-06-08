import { 
    Router, 
    Request, 
    Response 
} from "express";
import CxpProveedorController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { 
    getAllProveedorValidate,
    getByCodProveedorValidate, 
    deleteProveedorValidate,
    updateProveedorValidate,
    insertProveedorValidate,
    getComboProveedorValidate
 } from './validations';

const routes                    = Router();
const cxpProveedorController = new CxpProveedorController();
const respEndpointHelper        = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProveedorController.getAll(req);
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
    '/:codEmpresa/:codProveedor',
    desencriptacionMdw,
    validate(getByCodProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProveedorController.getByCodProveedor(req);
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
    '/get-combo-by-cod-empresa-and-cod-clase-proveedor/:codEmpresa/:codClaseProveedor',
    desencriptacionMdw,
    validate(getComboProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProveedorController.getComboByCodClaseProveedor(req);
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
    validate(insertProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProveedorController.insert(req);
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
    '/:codEmpresa/:codProveedor',
    desencriptacionMdw,
    validate(updateProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProveedorController.update(req);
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
    '/:codEmpresa/:codProveedor',
    desencriptacionMdw,
    validate(deleteProveedorValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cxpProveedorController.delete(req);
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