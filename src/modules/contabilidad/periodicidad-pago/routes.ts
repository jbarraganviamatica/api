import { Router, Request, Response } from "express";
import { validate } from "express-validation";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import { desencriptacionMdw } from "../../../middlewares/desencriptacionMdw";
import ConPeriodicidadPagoController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import { getComboPeriodicidadValidate } from "./validations";

const routes                           = Router();
const conPeriodicidadPagoController    = new ConPeriodicidadPagoController();
const respEndpointHelper               = new RespEndpointHelper();

routes.get(
    '/get-combo',
    desencriptacionMdw,
    validate(getComboPeriodicidadValidate), 
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conPeriodicidadPagoController.getCombo(req);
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