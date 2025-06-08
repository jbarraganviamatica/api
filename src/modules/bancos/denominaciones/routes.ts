import { Router, Request, Response } from "express";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import CajBankDenominacionesController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { validate } from "express-validation";
import { getAllDenominacionesValidate } from "./validations";


const routes                          = Router();
const respEndpointHelper              = new RespEndpointHelper();
const cajBankDenominacionesController = new CajBankDenominacionesController();

routes.get(
    '/get-all-by-cod-empresa',
    validate(getAllDenominacionesValidate),
    accessElasticMdw, 
    async (req: Request, res: Response) => {
        try {
            const data = await cajBankDenominacionesController.getAllByCodEmpresa(req);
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