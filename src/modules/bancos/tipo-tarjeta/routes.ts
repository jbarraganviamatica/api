import { Request, Response, Router } from "express";
import { validate } from "express-validation";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import CajBankTipoTarjetaController from "./controller";
import { accessElasticMdw } from '../../../middlewares/accessElasticMdw';
import { CodigoHttpEnum } from '../../../enum/codigosHttpEnum';
import {
    getAllByCodEmpresaValidate, 
    autocompleteTipoTarjetaValidate,
    getAllTipoTarjetaValidate,
    getByCodTipoTarjetaValidate,
    insertTipoTarjetaValidate,
    updateTipoTarjetaValidate,
    deleteTipoTarjetaValidate,
    getComboTipoTarjetaValidate
} from './validations';

const routes = Router();
const cajBankTipoTarjetaController =  new CajBankTipoTarjetaController();
const respEndpointHelper            = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllTipoTarjetaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTipoTarjetaController.getAll(req);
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
    '/:codEmpresa',
    validate(getAllByCodEmpresaValidate,{},{}),
    accessElasticMdw,
   async (req:Request, res: Response) => {
    try {
        const data = await cajBankTipoTarjetaController.getAllByCodEmpresa(req);
        respEndpointHelper.success(req,res,data)
    } catch (error) {
        respEndpointHelper.fail(req,res,CodigoHttpEnum.BadRequest,error);
    }
   }
)

routes.get(
    '/get-combo-by-cod-empresa/:codEmpresa',
    validate(getComboTipoTarjetaValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTipoTarjetaController.getCombo(req);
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
    '/get-autocomplete/:codEmpresa/:campoBusqueda',
    validate(autocompleteTipoTarjetaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTipoTarjetaController.getAutocomplete(req);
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
    '/:codEmpresa/:codTipoTarjeta',
    validate(getByCodTipoTarjetaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTipoTarjetaController.getByCodTipoTarjeta(req);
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
    validate(insertTipoTarjetaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTipoTarjetaController.insert(req);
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
    '/:codEmpresa/:codTipoTarjeta',
    validate(updateTipoTarjetaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTipoTarjetaController.update(req);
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
    '/:codEmpresa/:codTipoTarjeta',
    validate(deleteTipoTarjetaValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankTipoTarjetaController.delete(req);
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