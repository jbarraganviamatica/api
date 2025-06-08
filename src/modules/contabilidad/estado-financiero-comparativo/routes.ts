import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { getAllEstFinComparativoValidate } from "./validations";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import EstFinComparativoController from "./controller";

const routes                        = Router();
const estFinComparativoController   = new EstFinComparativoController();
const respEndpointHelper            = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEstFinComparativoValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await estFinComparativoController.getAllEstFinComparativo(res,req);            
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

export default routes; 