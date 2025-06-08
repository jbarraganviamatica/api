import { Router, Request, Response } from "express";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { getAllAsientosPlantillaDetValidate } from "./validations";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import ConAsientoPlantillaDetController from "./controller";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";

const routes                            = Router();
const conAsientoPlantillaDetController  = new ConAsientoPlantillaDetController();
const respEndpointHelper                = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllAsientosPlantillaDetValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conAsientoPlantillaDetController.getAll(req);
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