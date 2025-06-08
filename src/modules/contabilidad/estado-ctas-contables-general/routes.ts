import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import EstCuentasContablesController from "./controller";
import { getAllEstCuentasContablesValidate } from "./validations";

const routes                            = Router();
const estCuentasContablesController     = new EstCuentasContablesController();
const respEndpointHelper                = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEstCuentasContablesValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await estCuentasContablesController.getAllEstCuentasContables(res,req);            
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