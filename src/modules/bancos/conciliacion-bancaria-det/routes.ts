import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import BanConciliacionDetController from "./controller";
import { getAllDetMovimientosValidate, getAllMovSeleccionadosValidate } from "./validations";

const routes                             = Router();
const banConciliacionDetController       = new BanConciliacionDetController();
const respEndpointHelper                 = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllDetMovimientosValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await banConciliacionDetController.getAllDetMovimientos(req);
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
    '/get-all-mov-seleccionados',
    validate(getAllMovSeleccionadosValidate, {}, {}),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {            
            const data = await banConciliacionDetController.getAllDetRegistrosSeleccionados(req);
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