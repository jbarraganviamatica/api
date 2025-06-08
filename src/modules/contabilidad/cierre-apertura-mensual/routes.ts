import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import ConCierreContableController from "./controller";
import { 
    aperturarCerrarMesValidate,
    getAllCierreContValidate,
    getByCodCierreContValidate
} from "./validations";

const routes                        = Router();
const conCierreContableController   = new ConCierreContableController();
const respEndpointHelper            = new RespEndpointHelper();

routes.get(
    '/:codEmpresa/:codCierreContable',
    desencriptacionMdw,
    validate(getByCodCierreContValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conCierreContableController.getByCod(req);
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
    '/get-all-by-cod-empresa-and-anio/:codEmpresa/:codSecPeriodo',
    validate(getAllCierreContValidate, {}, {}),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await conCierreContableController.getAllCierreAperturaMensual(req);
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
    '/aperturar-mes/:codEmpresa/:codSecPeriodo/:codCierreContable',
    desencriptacionMdw,
    validate(aperturarCerrarMesValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conCierreContableController.aperturarMes(req);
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
    '/cerrar-mes/:codEmpresa/:codSecPeriodo/:codCierreContable',
    desencriptacionMdw,
    validate(aperturarCerrarMesValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conCierreContableController.cerrarMes(req);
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