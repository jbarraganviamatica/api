import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import BanConciliacionCabController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { 
    aperturarConciliacionValidate,
    finalizarConciliacionValidate, 
    getAllConciliacionBanValidate, 
    getByCodConciliacionBanValidate, 
    getChequesNoCobradosValidate, 
    getFechaCorteAntValidate, 
    getUltConciliacionValidate, 
    insertConciliacionValidate, 
    updateConciliacionValidate
} from "./validations";

const routes                        = Router();
const banConciliacionCabController  = new BanConciliacionCabController();
const respEndpointHelper            = new RespEndpointHelper();


routes.get(
    '/',
    validate(getAllConciliacionBanValidate, {}, {}),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await banConciliacionCabController.getAll(req);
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
    '/:codEmpresa/:codCabConciliacion',
    desencriptacionMdw,
    validate(getByCodConciliacionBanValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banConciliacionCabController.getByCod(req);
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
    '/get-cheque-girado-no-cobrado',
    validate(getChequesNoCobradosValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await banConciliacionCabController.getChequesGiradoNoCobrado(req);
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
    '/get-fecha-corte-ant/:codEmpresa/:codMaestroBancos',
    validate(getFechaCorteAntValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await banConciliacionCabController.getFechaCorteAnt(req);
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
    '/get-ult-conciliacion/:codEmpresa/:codMaestroBancos',
    validate(getUltConciliacionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await banConciliacionCabController.getSaldoUltConciliacion(req);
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
    validate(insertConciliacionValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banConciliacionCabController.insert(req);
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
    '/:codEmpresa/:codCabConciliacion', 
    desencriptacionMdw,
    validate(updateConciliacionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banConciliacionCabController.update(req);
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
    '/finalizar/:codEmpresa/:codCabConciliacion', 
    desencriptacionMdw,
    validate(finalizarConciliacionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banConciliacionCabController.finalizarConciliacion(req);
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
    '/aperturar/:codEmpresa/:codCabConciliacion', 
    desencriptacionMdw,
    validate(aperturarConciliacionValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await banConciliacionCabController.aperturarConciliacion(req);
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