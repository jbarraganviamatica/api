import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import ConPeriodoContableController from "./controller";
import { 
    getAllPeriodoContValidate, 
    getByCodPeriodoContValidate, 
    insertPeriodoContValidate, 
    updatePeriodoContValidate,
    deletePeriodoContValidate,
    aperturarCerrarMesValidate,
    getComboByCodEmpresaValidate
} from "./validations";

const routes                        = Router();
const conPeriodoContableController  = new ConPeriodoContableController();
const respEndpointHelper            = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllPeriodoContValidate, {}, {}),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.getAll(req);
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
    '/get-combo-periodo-by-cod-empresa/:codEmpresa',
    desencriptacionMdw,
    validate(getComboByCodEmpresaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.getCombo(req);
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
)

routes.get(
    '/get-max-periodo-by-cod-empresa/:codEmpresa',
    desencriptacionMdw,
    validate(getComboByCodEmpresaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.getMaxPeriodo(req);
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
    '/:codEmpresa/:codSecPeriodo',
    desencriptacionMdw,
    validate(getByCodPeriodoContValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.getByCod(req);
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
    validate(insertPeriodoContValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.insert(req);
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
    '/:codEmpresa/:codSecPeriodo',
    desencriptacionMdw,
    validate(updatePeriodoContValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.update(req);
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
    '/aperturar-periodo/:codEmpresa/:codSecPeriodo',
    desencriptacionMdw,
    validate(aperturarCerrarMesValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.aperturarPeriodo(req);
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
    '/cerrar-periodo/:codEmpresa/:codSecPeriodo',
    desencriptacionMdw,
    validate(aperturarCerrarMesValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.cerrarPeriodo(req);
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
    '/:codEmpresa/:codSecPeriodo', 
    desencriptacionMdw,
    validate(deletePeriodoContValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodoContableController.delete(req);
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