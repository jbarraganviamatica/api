import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllValidate, getByCodCompraValidate, updateCompraValidate } from "./validations";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import AneImpAtsController from "./controller";

const routes               = Router();
const aneImpAtsController  = new AneImpAtsController();
const respEndpointHelper   = new RespEndpointHelper();

routes.get(
    '/compras',
    validate(getAllValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await aneImpAtsController.getAllCompras(req);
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
    '/reporte-excel-compras',
    validate(getAllValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await aneImpAtsController.getAllComprasReporte(res, req);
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

routes.get(
    '/compras/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(getByCodCompraValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await aneImpAtsController.getByCodCompras(req);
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
    '/ventas',
    validate(getAllValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await aneImpAtsController.getAllVentas(req);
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
    '/retenciones',
    validate(getAllValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await aneImpAtsController.getAllRetenciones(req);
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
    '/docs-anulados',
    validate(getAllValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await aneImpAtsController.getAllAnulaciones(req);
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
    '/compras/:codEmpresa/:codMovimiento',
    desencriptacionMdw,
    validate(updateCompraValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await aneImpAtsController.updateCompras(req);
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