import { Router, Request, Response } from "express";
import { CodigoHttpEnum } from "../../../enum/codigosHttpEnum";
import { validate } from "express-validation";
import { getAllEstEvoPatrimonioValidate } from "./validations";
import { accessElasticMdw } from "../../../middlewares/accessElasticMdw";
import RespEndpointHelper from "../../../helpers/respEndpointHelper";
import ConEstEvoPatrimonioController from "./controller";

const routes                            = Router();
const conEstEvoPatrimonioController     = new ConEstEvoPatrimonioController();
const respEndpointHelper                = new RespEndpointHelper();

routes.get(
    '/',
    validate(getAllEstEvoPatrimonioValidate),
    accessElasticMdw,
    async (req: Request, res: Response) => {
        try {
            const data = await conEstEvoPatrimonioController.getAll(req);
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